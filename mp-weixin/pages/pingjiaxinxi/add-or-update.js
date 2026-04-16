  
const utils = getApp().utils
const menu = getApp().menu
const api = getApp().api
const base = getApp().base
const validate = getApp().validate
const des = getApp().des
const computedBehavior = require("miniprogram-computed").behavior;
Page({
	behaviors: [computedBehavior],
	data: {
		cross:'',
		baseurl: base.base.url,
		isAuth: [],
		userid: '',
		ruleForm: {


			minsubianhao: '',


			minsumingcheng: '',


			pingjiatupian: '',


			shangjiazhanghao: '',


			shangjiamingcheng: '',


			fangjianleixing: '',


			pingfen: '',


			pingjianeirong: '',


			zhanghao: '',


			xingming: '',


			shouji: '',


			pingjiashijian: '',


			crossuserid: '',


			crossrefid: '',


			shhf: '',
		},
		pingfenOptions: [],
		pingfenIndex: 0,
		// 登录用户信息
		user: {},
		ro:{
			minsubianhao : false,
			minsumingcheng : false,
			pingjiatupian : false,
			shangjiazhanghao : false,
			shangjiamingcheng : false,
			fangjianleixing : false,
			pingfen : false,
			pingjianeirong : false,
			zhanghao : false,
			xingming : false,
			shouji : false,
			pingjiashijian : false,
			crossuserid : false,
			crossrefid : false,
			shhf : false,
		},
		showType: 1,
	},
	computed:{



	},
	async onLoad(options) {
		let user = {}
		await api.get(`${wx.getStorageSync("nowTable")}/session`).then(rs=>{
			user = rs.data
		})
		let ruleForm = this.data.ruleForm
		let ro = this.data.ro
		// ss读取
		ruleForm.zhanghao = user.zhanghao
		ro.zhanghao = true;
		ruleForm.xingming = user.xingming
		ro.xingming = true;
		ruleForm.shouji = user.shouji
		ro.shouji = true;

		// 自定义下拉框值
		let pingfenOptions = "5,4,3,2,1".split(',')
		pingfenOptions.unshift("请选择评分");
		let pingfenIndex = 0
		if(ruleForm.pingfen) {
			for(let x in pingfenOptions) {
				if(pingfenOptions[x] == ruleForm.pingfen) {
					pingfenIndex = Number(x)
				}
			}
		}
		this.setData({
			pingfenOptions: pingfenOptions,
			pingfenIndex: pingfenIndex
		})
		this.data.ruleForm.userid = wx.getStorageSync("appUserid")
		if (options.refid) {
			// 如果上一级页面传递了refid，获取改refid数据信息
			this.data.ruleForm.refid = Number(options.refid);
			this.data.ruleForm.nickname = wx.getStorageSync("nickname");
		}
		// 如果是更新操作
		if (options.id) {
			// 获取信息
			await api.get('pingjiaxinxi/info/' + options.id).then(res=>{
				ruleForm = res.data;
			})
		}
		this.data.cross = options.cross||false;
		if(options.cross){
			var obj = wx.getStorageSync('crossObj');
			for (var o in obj){
				if(o=='minsubianhao'){
					ruleForm.minsubianhao = obj[o];
					ro.minsubianhao = true;
					continue;
				}
				if(o=='minsumingcheng'){
					ruleForm.minsumingcheng = obj[o];
					ro.minsumingcheng = true;
					continue;
				}
				if(o=='pingjiatupian'){
					ruleForm.pingjiatupian = obj[o].split(",")[0];
					ro.pingjiatupian = true;
					continue;
				}
				if(o=='shangjiazhanghao'){
					ruleForm.shangjiazhanghao = obj[o];
					ro.shangjiazhanghao = true;
					continue;
				}
				if(o=='shangjiamingcheng'){
					ruleForm.shangjiamingcheng = obj[o];
					ro.shangjiamingcheng = true;
					continue;
				}
				if(o=='fangjianleixing'){
					ruleForm.fangjianleixing = obj[o];
					ro.fangjianleixing = true;
					continue;
				}
				if(o=='pingfen'){
					ruleForm.pingfen = obj[o];
					for(let x in this.data.pingfenOptions) {
						if(this.data.pingfenOptions[x] == ruleForm.pingfen) {
							this.setData({
								pingfenIndex: Number(x)
							})
						}
					}
					ro.pingfen = true;
					continue;
				}
				if(o=='pingjianeirong'){
					ruleForm.pingjianeirong = obj[o];
					ro.pingjianeirong = true;
					continue;
				}
				if(o=='zhanghao'){
					ruleForm.zhanghao = obj[o];
					ro.zhanghao = true;
					continue;
				}
				if(o=='xingming'){
					ruleForm.xingming = obj[o];
					ro.xingming = true;
					continue;
				}
				if(o=='shouji'){
					ruleForm.shouji = obj[o];
					ro.shouji = true;
					continue;
				}
				if(o=='pingjiashijian'){
					ruleForm.pingjiashijian = obj[o];
					ro.pingjiashijian = true;
					continue;
				}
				if(o=='crossuserid'){
					ruleForm.crossuserid = obj[o];
					ro.crossuserid = true;
					continue;
				}
				if(o=='crossrefid'){
					ruleForm.crossrefid = obj[o];
					ro.crossrefid = true;
					continue;
				}
			}
		}
		this.setData({
			user: user,
			ro: ro,
			ruleForm: ruleForm,
			userid: wx.getStorageSync("appUserid"),
			[`ruleForm.pingjiashijian`]:  utils.getCurDateTime(),
		})
		if (wx.getStorageSync('raffleType') && wx.getStorageSync('raffleType') != null) {
			wx.removeStorageSync('raffleType')
			setTimeout(() => {
				this.onSubmitTap(null)
			}, 300)
		}
	},
	// 输入框回调
	bindKeyInput(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail.value
		})
	},
	// 下拉选择
	selChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.columnname}`]: this.data[`${e.target.dataset.columnname}Options`][e.detail.value],
			[`${e.target.dataset.columnname}Index`]: e.detail.value
		})
	},
	// 下拉多选
	mulSelShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		this.setData({
			[`${e.target.dataset.columnname}Show`]: true
		})
	},
	async mulSelConfirm(e){
		let columnname = e.target.dataset.columnname
		this.setData({
			[`${columnname}Show`]: false,
			[`ruleForm.${columnname}`]: e.detail.join(','),
			[`ruleForm.${columnname}s`]: e.detail
		})
	},
	mulSelCancel(e){
		this.setData({
			[`${e.target.dataset.columnname}Show`]: false
		})
	},
	// 日期时间选择
	dateTimeShow(e) {
		if(this.data.ro[e.target.dataset.columnname]) {
			return false
		}
		var name = e.target.dataset.columnname + 'Show'
		this.setData({
			[name]:true
		})
	},
	dateTimeChange(e) {
		var name = e.target.dataset.columnname
		this.setData({
			[`ruleForm.${name}`]: e.detail.date,
			[`${name}Show`]: false
		})
	},
	dateTimeCancel(e){
		var name = e.target.dataset.columnname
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
	// 富文本回调
	editorChange(e) {
		this.setData({
			[`ruleForm.${e.target.dataset.name}`]:e.detail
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
	getUUID () {
		return new Date().getTime();
	},
	beforeSubmit() {
		this.onSubmitTap(null)
	},
	async onSubmitTap(subMitType) {
		let that = this
		if(this.data.pingfenIndex==0) {
			this.data.ruleForm.pingfen = ''
		}
		//跨表计算判断
		var obj;
		if((!this.data.ruleForm.pingfen)){
			utils.msg(`评分不能为空`);
			return
		}
		if(this.data.ruleForm.pingfen&&(!validate.isIntNumer(this.data.ruleForm.pingfen))){
			utils.msg(`评分应输入整数`);
			return
		}
		//更新跨表属性
		var crossuserid;
		var crossrefid;
		var crossoptnum;
		var crossoptnum2;
		if(this.data.cross){
			var statusColumnName = wx.getStorageSync('statusColumnName');
			var statusColumnValue = wx.getStorageSync('statusColumnValue');
			if(statusColumnName!='') {
				if(!obj) {
					obj = wx.getStorageSync('crossObj');
				}
				if(!statusColumnName.startsWith("[")) {
					for (var o in obj){
						if(o==statusColumnName){
							obj[o] = statusColumnValue;
						}
					}
					var table = wx.getStorageSync('crossTable');
					await api.post(`${table}/update`,obj).then(rs=>{})
				} else {
					   crossuserid=Number(wx.getStorageSync('appUserid'));
					   crossrefid=obj['id'];
					   crossoptnum=wx.getStorageSync('statusColumnName');
					   crossoptnum=crossoptnum.replace(/\[/,"").replace(/\]/,"");
				}
			}
			//跨表计算
		}
		if(crossrefid && crossuserid) {
			this.data.ruleForm.crossuserid=crossuserid;
			this.data.ruleForm.crossrefid=crossrefid;
			let params = {
				page: 1,
				limit: 10,
				crossuserid: crossuserid,
				crossrefid: crossrefid,
			}
			await api.get('pingjiaxinxi/list',params).then(rs=>{
				crossoptnum2 = rs.data.total
			})
		}
		if (crossoptnum2&&crossoptnum2 >= crossoptnum) {
			utils.msg(wx.getStorageSync('tips'));
			wx.removeStorageSync('crossCleanType');
			return false;
		}
		let oet = {}
		let url = 'pingjiaxinxi/add'
		if(this.data.ruleForm.id){
			url = 'pingjiaxinxi/update'
		}
		await api.post(url, this.data.ruleForm).then(async oet=>{
			if(this.data.cross){
				wx.setStorageSync('crossCleanType',true);
			}
			utils.msgBack('提交成功');
		})
	},
})