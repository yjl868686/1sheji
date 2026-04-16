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
		loginTable: '',
		yonghuxingbieOptions: [],
		yonghuxingbieIndex: 0,
		indexBgUrl: '',
		indexLogoUrl: '',
	},
	onLoad(options) {
		if(options.loginTable) {
			var ruleForm,ro
			if(options.loginTable == 'yonghu') {
				ruleForm = {
					zhanghao: '',
					mima: '',
					touxiang: '',
					xingming: '',
					xingbie: '',
					shouji: '',
					nianling: '',
					shhf: '',
				}
				ro = {
					zhanghao: false,
					mima: false,
					touxiang: false,
					xingming: false,
					xingbie: false,
					shouji: false,
					nianling: false,
					sfsh: false,
					shhf: false,
				}
				this.yonghuInit()
			}
			if(options.loginTable == 'shangjia') {
				ruleForm = {
					shangjiazhanghao: '',
					mima: '',
					shangjiamingcheng: '',
					fuzeren: '',
					zizhicailiao: '',
					touxiang: '',
					shangjiadianhua: '',
					shhf: '',
				}
				ro = {
					shangjiazhanghao: false,
					mima: false,
					shangjiamingcheng: false,
					fuzeren: false,
					zizhicailiao: false,
					touxiang: false,
					shangjiadianhua: false,
					sfsh: false,
					shhf: false,
				}
				this.shangjiaInit()
			}
			
			this.setData({
				ruleForm: ruleForm,
				ro: ro,
				tableName: options.loginTable
			})
		}
		this.styleChange()
	},
	async styleChange() {
		api.get('config/info?name=appRegisterBackgroudImg').then((rs)=>{
			api.get('config/info?name=appRegLogo').then((rs2)=>{
				this.setData({
					indexBgUrl: rs.data&&rs.data.value?(this.data.baseurl + rs.data.value):'',
					indexLogoUrl: rs2.data&&rs2.data.value?(this.data.baseurl + rs2.data.value):'http://codegen.caihongy.cn/20241110/c7743dd7fb3a4f63b43ba377286106b2.jpg'
				})
			})
		})
	},
	onShow() {
		
	},
	async yonghuInit() {
		this.data.yonghuxingbieOptions = "男,女".split(',');
		this.setData({
			yonghuxingbieOptions: this.data.yonghuxingbieOptions,
		})
	},
	async shangjiaInit() {
		this.setData({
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
	// 多选下拉
	mulSelShow(e) {
		if(this.data.ro[e.currentTarget.dataset.columnname]) {
			return false
		}
		this.setData({
			[`${e.currentTarget.dataset.tablename}${e.currentTarget.dataset.columnname}Show`]: true
		})
	},
	mulSelConfirm(e){
		this.setData({
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Show`]: false,
			[`ruleForm.${e.target.dataset.columnname}`]: e.detail.join(',')
		})
	},
	mulSelCancel(e){
		this.setData({
			[`${e.target.dataset.tablename}${e.target.dataset.columnname}Show`]: false
		})
	},
	// 获取uuid
	getUUID () {
		return new Date().getTime();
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
	// 注册
	register() {
		if(`yonghu` == this.data.tableName){
			if((!this.data.ruleForm.zhanghao) ){
				utils.msg(`账号不能为空`);
				return
			}
			if((!this.data.ruleForm.mima) ){
				utils.msg(`密码不能为空`);
				return
			}
			if((this.data.ruleForm.mima!=this.data.ruleForm.mima2)){
				utils.msg(`两次密码输入不一致`);
				return
			}
			if((!this.data.ruleForm.xingming) ){
				utils.msg(`姓名不能为空`);
				return
			}
			if((!this.data.ruleForm.shouji) ){
				utils.msg(`手机不能为空`);
				return
			}
			if(this.data.ruleForm.shouji&&(!validate.isMobile(this.data.ruleForm.shouji))){
				utils.msg(`手机应输入手机格式`);
				return
			}
			if(this.data.ruleForm.nianling&&(!validate.isIntNumer(this.data.ruleForm.nianling))){
				utils.msg(`年龄应输入整数`);
				return
			}
		}
		if(`shangjia` == this.data.tableName){
			if((!this.data.ruleForm.shangjiazhanghao) ){
				utils.msg(`商家账号不能为空`);
				return
			}
			if((!this.data.ruleForm.mima) ){
				utils.msg(`密码不能为空`);
				return
			}
			if((this.data.ruleForm.mima!=this.data.ruleForm.mima2)){
				utils.msg(`两次密码输入不一致`);
				return
			}
			if((!this.data.ruleForm.shangjiamingcheng) ){
				utils.msg(`商家名称不能为空`);
				return
			}
			if((!this.data.ruleForm.zizhicailiao) ){
				utils.msg(`资质材料不能为空`);
				return
			}
			if((!this.data.ruleForm.touxiang) ){
				utils.msg(`头像不能为空`);
				return
			}
			if(this.data.ruleForm.shangjiadianhua&&(!validate.isMobile(this.data.ruleForm.shangjiadianhua))){
				utils.msg(`商家电话应输入手机格式`);
				return
			}
		}
		api.post(`${this.data.tableName}/register`,this.data.ruleForm).then((res)=>{
			if(res.code==0) {
				utils.msgBack('注册成功')
			}
		})
	},
})