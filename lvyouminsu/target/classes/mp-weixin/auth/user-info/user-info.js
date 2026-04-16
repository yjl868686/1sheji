const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
const des = getApp().des
Page({
	data: {
		baseurl: base.base.url,
		ruleForm: {},
		ro: {},
		tableName: '',
		yonghuxingbieOptions: [],
		yonghuxingbieIndex: 0,
	},
	async onLoad() {
		let table = wx.getStorageSync("nowTable");
		await this.getSession()
		let that = this
		let ruleForm = this.data.ruleForm
		let ro = {}
		if(table=='yonghu'){
			// 自定义下拉框值
			let yonghuxingbieOptions = "男,女".split(',');
			let yonghuxingbieIndex = 0
			yonghuxingbieOptions.forEach((item, index) => {
				if(item==ruleForm.xingbie) {
					yonghuxingbieIndex = index;
				}
			});
			this.setData({
				yonghuxingbieOptions: yonghuxingbieOptions,
				yonghuxingbieIndex: yonghuxingbieIndex
			})
			ro = {
				zhanghao: true,
				mima: false,
				touxiang: false,
				xingming: false,
				xingbie: false,
				shouji: false,
				nianling: false,
				sfsh: false,
				shhf: false,
			}
		}
		if(table=='shangjia'){
			ro = {
				shangjiazhanghao: true,
				mima: false,
				shangjiamingcheng: false,
				fuzeren: false,
				zizhicailiao: false,
				touxiang: false,
				shangjiadianhua: false,
				sfsh: false,
				shhf: false,
			}
		}
		this.setData({
			tableName: table,
			ro: ro,
		})
	},
	// 获取用户信息
	async getSession(){
		await api.get(`${wx.getStorageSync("nowTable")}/session`).then(rs=>{
			this.setData({
				ruleForm: rs.data
			})
			wx.setStorageSync('userSession',JSON.stringify(rs.data))
		})
	},
	// 下拉选择
	selChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: this.data[`${e.target.dataset.tablename}${e.target.dataset.columnname}Options`][e.detail.value],
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Index`]: e.detail.value
		})
	},
	selChange2(e) {
		this.data.ruleForm[`${e.target.dataset.columnname}`] = this.data[`${e.target.dataset.tablename}${e.target.dataset.columnname}Options`][e.detail.value]
		api.get(`follow/${e.target.dataset.reftable}/${e.target.dataset.refcolumn}`,{
			columnValue: this.data[`${e.target.dataset.tablename}${e.target.dataset.columnname}Options`][e.detail.value]
		}).then((res)=>{
			if(this.data.tableName == 'yonghu'){
			}
			if(this.data.tableName == 'shangjia'){
			}
			this.setData({
				ruleForm: this.data.ruleForm,
				[`${e.target.dataset.tablename}${e.target.dataset.columnname}Index`]: e.detail.value
			})
		})
	},
	// 下拉多选
	mulSelShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		this.setData({
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Show`]: true
		})
	},
	mulSelConfirm(e){
		this.setData({
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Show`]: false,
			[`ruleForm.${e.target.dataset.columnname}`]: e.detail.join(','),
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}s`]: e.detail
		})
	},
	mulSelCancel(e){
		this.setData({
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Show`]: false
		})
	},
	// 日期时间选择
	dateTimeShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		var name = e.target.dataset.tablename + e.target.dataset.columnname + 'Show'
		this.setData({
			[name]:true
		})
	},
	dateTimeChange(e) {
		var name = e.target.dataset.tablename + e.target.dataset.columnname
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: e.detail.date,
			[`${name}Show`]: false
		})
	},
	dateTimeCancel(e){
		var name = e.target.dataset.tablename + e.target.dataset.columnname
		this.setData({
			[`${name}Show`]: false
		})
	},
	// 日期选择
	dateChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: e.detail.value
		})
	},
	// 上传回调
	uploadTap(e) {
		if(this.data.ro[e.currentTarget.dataset.columnname]) {
			return false
		}
		api.upload(e.currentTarget.dataset.mediatype).then((res)=>{
			this.setData({
				[`ruleForm.${e.currentTarget.dataset.columnname}`]: 'upload/' + res.file
			})
		})
	},
	// 输入框回调
	bindKeyInput(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail.value
		})
	},
	// 富文本回调
	editorChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail
		})
	},
	// 提交
	async update() {
		let tableName = this.data.tableName
		let ruleForm = this.data.ruleForm
		if(`yonghu` == tableName&&(!ruleForm.zhanghao)){
			utils.msg(`账号不能为空`);
			return
		}
		if(`yonghu` == tableName&&(!ruleForm.mima)){
			utils.msg(`密码不能为空`);
			return
		}
		if(`yonghu` == tableName&&(!ruleForm.xingming)){
			utils.msg(`姓名不能为空`);
			return
		}
		if(`yonghu` == tableName&&(!ruleForm.shouji)){
			utils.msg(`手机不能为空`);
			return
		}
		if(`yonghu` == tableName && ruleForm.shouji&&(!validate.isMobile(ruleForm.shouji))){
			utils.msg(`手机应输入手机格式`);
			return
		}
		if(`yonghu` == tableName && ruleForm.nianling&&(!validate.isIntNumer(ruleForm.nianling))){
			utils.msg(`年龄应输入整数`);
			return
		}
		if(`shangjia` == tableName&&(!ruleForm.shangjiazhanghao)){
			utils.msg(`商家账号不能为空`);
			return
		}
		if(`shangjia` == tableName&&(!ruleForm.mima)){
			utils.msg(`密码不能为空`);
			return
		}
		if(`shangjia` == tableName&&(!ruleForm.shangjiamingcheng)){
			utils.msg(`商家名称不能为空`);
			return
		}
		if(`shangjia` == tableName&&(!ruleForm.zizhicailiao)){
			utils.msg(`资质材料不能为空`);
			return
		}
		if(`shangjia` == tableName&&(!ruleForm.touxiang)){
			utils.msg(`头像不能为空`);
			return
		}
		if(`shangjia` == tableName && ruleForm.shangjiadianhua&&(!validate.isMobile(ruleForm.shangjiadianhua))){
			utils.msg(`商家电话应输入手机格式`);
			return
		}
		api.post(`${tableName}/update`,ruleForm).then(rs=>{
			utils.msgBack('修改成功')
			this.getSession()
		})
	},
	logout() {
		wx.clearStorageSync()
		utils.jump('/auth/login/login');
	},
})