// 云函数: bindStaff
// 功能: 员工输入邀请码自助绑定角色，自动将 OpenID 写入 authorized_staff
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// ====== 邀请码配置 ======
// 修改这里的邀请码即可，建议上线后定期更换
const INVITE_CODES = {
  'HUAYUAN_MANAGER_2026': 'manager',
  'HUAYUAN_RIDER_2026': 'rider'
}

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  const { code, name, phone } = event

  // 1. 验证邀请码
  const role = INVITE_CODES[code]
  if (!role) {
    return { success: false, error: '邀请码无效' }
  }

  // 2. 验证必填信息
  if (!name || !phone) {
    return { success: false, error: '请填写姓名和手机号' }
  }

  try {
    // 3. 检查是否已绑定
    const existing = await db.collection('authorized_staff')
      .where({ openid: openid })
      .get()

    if (existing.data.length > 0) {
      // 已存在记录，更新角色
      await db.collection('authorized_staff').doc(existing.data[0]._id).update({
        data: {
          role: role,
          name: name,
          phone: phone,
          active: true,
          bindTime: new Date()
        }
      })
      return { success: true, role: role, message: '已更新绑定信息' }
    }

    // 4. 新增绑定记录
    await db.collection('authorized_staff').add({
      data: {
        openid: openid,
        role: role,
        name: name,
        phone: phone,
        active: true,
        bindTime: new Date()
      }
    })

    return { success: true, role: role, message: '绑定成功' }
  } catch (err) {
    console.error('绑定失败', err)
    return { success: false, error: err.message }
  }
}
