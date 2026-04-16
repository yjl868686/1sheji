const api = getApp().api
const utils = getApp().utils
Page({
	data: {
		user: {},
		table: '',
		obj: {}
	},
	async onShow() {
		let table = wx.getStorageSync("paytable");
		let obj = wx.getStorageSync("payObject");
		this.data.table = table;
		this.data.obj = obj;
	},
	async submitTap() {
		var that = this;
		wx.showModal({
			title: '提示',
			content: '是否确认支付',
			success: async function(obj) {
				if (obj.confirm) {
					var hasBackType = false
					that.data.obj.ispay = "已支付";
					await api.post(`${that.data.table}/update`, that.data.obj).then(rs=>{})
					utils.msgBack('支付成功');
					wx.setStorageSync('payType',true);
				}
			}
		})
	}
})