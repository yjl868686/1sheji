const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
Page({
	data: {
		baseurl: base.base.url,
		loginType: 1,
		username: '',
		password: '',
		options: [
			'请选择登录用户类型',
		],
		optionsValues: [
			'',
			'yonghu',
		],
		roleNum: 0,
		index: 0,
		indexBgUrl: '',
		indexLogoUrl: '',
	},
	onLoad() {
		let options = ['请选择登录用户类型'];
		let menus = menu.list();
		this.data.menuList = menus;
		for(let i=0;i<this.data.menuList.length;i++){
			if(this.data.menuList[i].hasFrontLogin=='是'){
				options.push(this.data.menuList[i].roleName);
				this.data.roleNum++;
			}
		}
		if(this.data.roleNum==1) {
			this.data.index = 1;
		}
		this.setData({
			roleNum: this.data.roleNum,
			options: options
		})
		this.styleChange()
	},
	async styleChange() {
		api.get('config/info?name=appLoginBackgroundImg').then((rs)=>{
			api.get('config/info?name=appLoginLogo').then((rs2)=>{
				this.setData({
					indexBgUrl: rs.data&&rs.data.value?(this.data.baseurl + rs.data.value):'',
					indexLogoUrl: rs2.data&&rs2.data.value?(this.data.baseurl + rs2.data.value):'http://codegen.caihongy.cn/20241110/c7743dd7fb3a4f63b43ba377286106b2.jpg'
				})
			})
		})
	},
	bindKeyInput(e){
		this.setData({
			[e.target.dataset.name]:e.detail.value
		})
	},
	


	/**
		* 用户类型选择
	*/
	optionsChange(e) {
		this.setData({
			index: e.detail.value
		})
	},
	onLoginTap() {
		if(this.data.loginType==1) {
			if (!this.data.username) {
				utils.msg('请输入用户名')
				return
			}
			if (!this.data.password) {
				utils.msg('请输入用户密码')
				return
			}
			if (!this.data.optionsValues[this.data.index]) {
				utils.msg('请选择登录用户类型')
				return
			}
		}
		this.loginPost()

	},
	async loginPost() {
		let that = this
		api.getNoLogin(`${this.data.optionsValues[this.data.index]}/login`,{
			username: this.data.username,
			password: this.data.password
		}).then((res)=>{
			if(res.code==0) {
				wx.removeStorageSync("useridTag");
				wx.setStorageSync("appToken", res.token);
				wx.setStorageSync("nickname",this.data.username);
				wx.setStorageSync("nowTable", `${this.data.optionsValues[this.data.index]}`);
				api.get(`${this.data.optionsValues[this.data.index]}/session`).then((rs)=>{
					if(rs.data.touxiang) {
						wx.setStorageSync('frontHeadportrait', rs.data.touxiang);
					} else if(rs.data.headportrait) {
						wx.setStorageSync('frontHeadportrait', rs.data.headportrait);
					}
					if(that.data.optionsValues[that.data.index]== 'yonghu') {
						wx.setStorageSync('appExamName', rs.data.xingming);
					}
					wx.setStorageSync('userSession',JSON.stringify(rs.data))
					// 保存用户id
					wx.setStorageSync("appUserid", rs.data.id);
					if(rs.data.vip) {
						wx.setStorageSync("vip", rs.data.vip);
					}
					wx.setStorageSync("appRole", `${that.data.options[that.data.index]}`);
					utils.tab('/pages/home/home')
				})
			}
		})
	},
	/**
		* 注册跳转
	*/
	onRegisterTap(e) {
		utils.jump('../register/register?loginTable=' + e.target.dataset.role)
	},
	onForgetTap() {
		utils.jump('../forget/forget')
	},
})