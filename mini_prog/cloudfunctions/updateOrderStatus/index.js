// 云函数入口文件 - 更新订单状态（含权限校验）
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV // 使用当前云环境
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  const { orderId, updateData } = event

  try {
    // ========== 权限校验 ==========
    // 查询调用者是否为授权员工（manager 或 rider）
    const staffResult = await db.collection('authorized_staff')
      .where({
        openid: openid,
        active: true
      })
      .get()

    if (staffResult.data.length === 0) {
      return {
        success: false,
        error: '无操作权限：您不是授权员工',
        openid: openid
      }
    }

    const staff = staffResult.data[0]

    // Rider 只能执行抢单(delivering)和完成(completed)操作
    if (staff.role === 'rider') {
      const allowedStatuses = ['delivering', 'completed']
      if (!allowedStatuses.includes(updateData.status)) {
        return {
          success: false,
          error: '配送员无权执行此操作'
        }
      }
    }

    // ========== 执行更新 ==========
    const result = await db.collection('orders').doc(orderId).update({
      data: updateData
    })
    
    return {
      success: true,
      data: result,
      operatedBy: {
        openid: openid,
        name: staff.name,
        role: staff.role
      }
    }
  } catch (err) {
    console.error(err)
    return {
      success: false,
      error: err.message || err
    }
  }
}
