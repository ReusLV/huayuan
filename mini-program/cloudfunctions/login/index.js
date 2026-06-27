// 云函数: login
// 功能: 获取用户 OpenID 并查询 authorized_staff 集合确定角色
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  try {
    // 查询授权员工表
    const staffResult = await db.collection('authorized_staff')
      .where({
        openid: openid,
        active: true
      })
      .get()

    if (staffResult.data.length > 0) {
      const staff = staffResult.data[0]
      return {
        success: true,
        openid: openid,
        role: staff.role,        // 'manager' | 'rider'
        staffInfo: {
          name: staff.name,
          phone: staff.phone,
          role: staff.role
        }
      }
    }

    // 普通用户
    return {
      success: true,
      openid: openid,
      role: 'user',
      staffInfo: null
    }
  } catch (err) {
    console.error('login 云函数异常', err)
    return {
      success: false,
      openid: openid,
      role: 'user',
      staffInfo: null,
      error: err.message
    }
  }
}
