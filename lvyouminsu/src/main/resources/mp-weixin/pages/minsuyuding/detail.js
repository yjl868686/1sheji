const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
Page({
	data: {
		id: 0,
		detail: {},
		isAuth: [],
		userid: '',
		title: '',
		baseurl: base.base.url,
		user: null,
		getUserType: true,
		username: wx.getStorageSync("nickname"),
		swiperList: [],
		sfshPopup: false,
		sfshIndex: 0,
		sfshOptions: ['待审核','通过','不通过'],
		// 跨表选项
		dingdanzhuangtaiCrossSelect:'已入住,待入住'.split(','),
		// 跨表选项
		dingdanzhuangtaiCrossSelect:'已入住,待入住'.split(','),
		scrollTop: 0,
	},
	async onLoad(options) {
		if(options.id) {
			this.data.id = options.id
		}
		if(options.userid) {
			this.data.userid = options.userid
		}
		if(wx.getStorageSync('appToken')) {
			this.data.getUserType = false
			// 获取用户信息
			await api.get(`${wx.getStorageSync("nowTable")}/session`,{}).then((rs)=>{
				this.setData({
					user: rs.data
				})
			})
		}
		this.getDetail()
	},
	scrollTopClick(){
		wx.pageScrollTo({
			scrollTop: 0
		})
	},
	onPageScroll(e) {
		this.setData({
			scrollTop: e.scrollTop
		})
	},
	async onShow() {
		if(wx.getStorageSync('appToken')) {
			if(this.data.getUserType) {
				// 获取用户信息
				await api.get(`${wx.getStorageSync("nowTable")}/session`,{}).then((rs)=>{
					this.setData({
						user: rs.data
					})
				})
			}else {
				this.data.getUserType = true
			}
		}
		if(this.data.userid){
			this.setData({
				userid: this.data.userid,
				isAuth: utils.isAuth('minsuyuding')
			})
		}else {
			this.setData({
				isAuth: utils.isAuthFront('minsuyuding')
			})
		}
		let crossCleanType = wx.getStorageSync('crossCleanType')
		if(crossCleanType) {
			wx.removeStorageSync('crossCleanType')
			this.getDetail();
		}
		let payType = wx.getStorageSync('payType')
		if(payType){
			wx.removeStorageSync('payType')
			this.getDetail();
		}
	},
	getDetail(type=1) {
		api.get('minsuyuding/detail/' + this.data.id, {}).then((res)=>{
			let reg=new RegExp('http://localhost:8080/lvyouminsu/upload','g')//g代表全部
			let reg2=new RegExp('<img','g')//g代表全部

			// 轮播图片
			let swiperList = res.data.tupian ? res.data.tupian.split(",") : [];
			
			if(type==2){
				res.data.discussnum++
				api.post('minsuyuding/update',res.data).then((rs2)=>{})
			}
			// 数据存储
			this.setData({
				detail: res.data,
				title: res.data.minsumingcheng,
				// 轮播
				swiperList: swiperList,
			})
		})
	},
	isJSON(str) {
		try {
			JSON.parse(str);
			return true;
		} catch (e) {
			return false;
		}
	},
	// 拨打电话
	callClick(e){
		let phone = e.currentTarget.dataset.phone
		wx.makePhoneCall({
			phoneNumber: phone
		})
	},
	linkOthers(e) {
		let url = e.currentTarget.dataset.url
		wx.navigateTo({
			url:"/auth/linkOthers/linkOthers?url=" + encodeURIComponent(url)
		});
	},
	// 支付
	onPayTap(){
		let that = this
		if(!this.data.user){
			utils.msg("请先登录")
			setTimeout(()=>{
				utils.jump('/auth/login/login')
			},1500)
			return false
		}
		if(this.data.detail.sfsh!='是') {
			utils.msg("请审核通过后再操作");
			return
		}
		wx.setStorageSync('paytable','minsuyuding');
		wx.setStorageSync('payObject',this.data.detail);
		utils.jump('/buy/pay-confirm/pay-confirm?type=1')
	},
	// 跳转其他详情
	onDetailTap(e) {
		let item = e.currentTarget.dataset.item
		wx.setStorageSync("useridTag",this.data.userid);
		utils.jump(`./detail?id=${item.id}&userid=`+this.data.userid)
	},
	// 跨表
	async onAcrossTap(e){
		let tableName = e.currentTarget.dataset.tableName
		let crossOptAudit = e.currentTarget.dataset.crossOptAudit
		let crossOptPay = e.currentTarget.dataset.crossOptPay
		let statusColumnName = e.currentTarget.dataset.statusColumnName
		let tips = e.currentTarget.dataset.tips
		let statusColumnValue = e.currentTarget.dataset.statusColumnValue
		let that = this
		if(!this.data.user){
			utils.msg("请先登录")
			setTimeout(()=>{
				utils.jump('/auth/login/login')
			},1500)
			return false
		}
		if(crossOptAudit=='是'&&this.data.detail.sfsh!='是') {
			utils.msg("请审核通过后再操作");
			return
		}
		if(crossOptPay=='是'&&this.data.detail.ispay!='已支付') {
			utils.msg('请支付完成再操作')
			return
		}
		wx.setStorageSync('crossTable','minsuyuding');
		wx.setStorageSync(`crossObj`, this.data.detail);
		wx.setStorageSync(`statusColumnName`, statusColumnName);
		wx.setStorageSync(`statusColumnValue`, statusColumnValue);
		wx.setStorageSync(`tips`, tips);
		if(statusColumnName!=''&&!statusColumnName.startsWith("[")) {
			var obj = wx.getStorageSync('crossObj');
			for (var o in obj){
				if(o==statusColumnName && obj[o]==statusColumnValue){
					utils.msg(tips);
					return
				}
			}
		}
		utils.jump(`../${tableName}/add-or-update?cross=true`);
	},
	getSecondToDate() {
		var time = this.data.count;
		if (null != time && "" != time) {
			if (time > 60 && time < 60 * 60) {
				time =
					parseInt(time / 60.0) +
					"分钟" +
					parseInt((parseFloat(time / 60.0) - parseInt(time / 60.0)) * 60) +
					"秒";
			} else if (time >= 60 * 60 && time < 60 * 60 * 24) {
				time =
					parseInt(time / 3600.0) +
					"小时" +
					parseInt(
						(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
					) +
					"分钟" +
					parseInt(
						(parseFloat(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							) -
							parseInt(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							)) *
						60
					) +
					"秒";
			} else if (time >= 60 * 60 * 24) {
				time =
					parseInt(time / 3600.0 / 24) +
					"天" +
					parseInt(
						(parseFloat(time / 3600.0 / 24) - parseInt(time / 3600.0 / 24)) *
						24
					) +
					"小时" +
					parseInt(
						(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
					) +
					"分钟" +
					parseInt(
						(parseFloat(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							) -
							parseInt(
								(parseFloat(time / 3600.0) - parseInt(time / 3600.0)) * 60
							)) *
						60
					) +
					"秒";
			} else {
				time = parseInt(time) + "秒";
			}
		}
		return time;
	},
	imgView(e) {
		let url = e.currentTarget.dataset.url
		let arr = []
		for(let x in this.data.swiperList){
			arr.push(this.data.swiperList[x].substr(0,4)=='http'?this.data.swiperList[x]:this.data.baseurl + this.data.swiperList[x])
		}
		wx.previewImage({
			current: url,
			urls: arr
		})
	},
	// 下载
	download(e){
		let url = e.currentTarget.dataset.url
		if(!url){
			return false
		}
		let that = this;
		url=that.data.baseurl +  url;
		wx.downloadFile({
			url: url,
			success: (res) => {
				if (res.statusCode === 200) {
					utils.msg('下载成功');
					wx.saveFile({
						tempFilePath: res.tempFilePath, //临时路径
						success: function(obj) {
							wx.showToast({
								icon: 'success',
								mask: true,
								title: '下载成功' , 
								duration: 2000,
							});
							setTimeout(() => {
								var filePath = obj.savedFilePath;
								wx.openDocument({ //新开页面打开文档，支持格式：doc, xls, ppt, pdf, docx, xlsx, pptx。
									filePath: filePath,
									showMenu: true,
									success: function(res) {
									}
								});
							}, 2000)
						}
					});
				}
			}
		});
	},
	onSHTap() {
		if(this.data.detail.sfsh=='是'||this.data.detail.sfsh=='否') {
			utils.msg('已审核完成');
			return;
		}
		this.setData({
			sfshPopup: true
		})
	},
	// 完成审核
	async onFinishTap() {
		if(!this.data.detail.sfsh){
			utils.msg('请选择审核状态');
			return
		}
		if(!this.data.detail.shhf){
			utils.msg('请填写审核回复');
			return
		}
		if(this.data.detail.sfsh=="通过"){
			this.data.detail.sfsh = '是'
		}
		if(this.data.detail.sfsh=="不通过"){
			this.data.detail.sfsh = '否'
		}
		if(this.data.detail.sfsh=="待审核"){
			this.data.detail.sfsh = '待审核'
		}
		if(this.data.detail.sfsh=='是') {
			await api.post('updateColumn/minsuxinxi/1',{
				csuUpdateColumn: 'fangjianzhuangtai',
				csuUpdateColumnValue: '已预订',
				csuConditionColumn: 'minsubianhao',
				csuConditionColumnValue: this.data.detail.minsubianhao
			}).then(ott=>{
				if(ott.code!=0) {
					utils.msg('已预订');
					return false
				}
			})
		}
		await api.post('minsuyuding/update',this.data.detail).then(async res=>{
		})
		utils.msg('审核成功');
		this.setData({
			detail: this.data.detail,
			sfshPopup: false
		})
	},
	// 关闭窗口
	onCloseWinTap() {
		this.setData({
			sfshPopup: false
		})
	},
	sfshChange(e){
		this.setData({
			[`detail.sfsh`]: this.data.sfshOptions[e.detail.value],
			sfshIndex: e.detail.value
		})
	},
	shhfKeyInput(e){
		this.data.detail.shhf = e.detail.value
	},

})