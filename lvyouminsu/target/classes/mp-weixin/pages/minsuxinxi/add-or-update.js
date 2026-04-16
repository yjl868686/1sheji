  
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


			tupian: '',


			fangjianleixing: '',


			minsuweizhi: '',


			fangjianzhuangtai: '可预订' ,


			jiage: '',


			fangjiansheshi: '',


			fangjianjianjie: '',


			shangjiazhanghao: '',


			shangjiamingcheng: '',


			reduciblenum: '',




			shhf: '',






			storeupnum: '',
		},
		fangjianleixingOptions: [],
		fangjianleixingIndex: 0,
		fangjianzhuangtaiOptions: [],
		fangjianzhuangtaiIndex: 0,
		// 登录用户信息
		user: {},
		ro:{
			minsubianhao : false,
			minsumingcheng : false,
			tupian : false,
			fangjianleixing : false,
			minsuweizhi : false,
			fangjianzhuangtai : false,
			jiage : false,
			fangjiansheshi : false,
			fangjianjianjie : false,
			shangjiazhanghao : false,
			shangjiamingcheng : false,
			reduciblenum : false,
			sfsh : false,
			shhf : false,
			clicktime : false,
			clicknum : false,
			storeupnum : false,
		},
		showType: 1,
		chartData1: {},
		opts1: {},
		chartType1: false,
		chartData2: {},
		opts2: {},
		chartType2: false,
	},
	computed:{



	},
	async onLoad(options) {
		if(options.showType) {
			if(options.userid){
				this.setData({
					userid: options.userid,
					isAuth: utils.isAuth('minsuxinxi'),
					showType: 2
				})
			}else {
				this.setData({
					isAuth: utils.isAuthFront('minsuxinxi'),
					showType: 2
				})
			}
			return false
		}
		let user = {}
		await api.get(`${wx.getStorageSync("nowTable")}/session`).then(rs=>{
			user = rs.data
		})
		let ruleForm = this.data.ruleForm
		let ro = this.data.ro
		// ss读取
		ruleForm.shangjiazhanghao = user.shangjiazhanghao
		ro.shangjiazhanghao = true;
		ruleForm.shangjiamingcheng = user.shangjiamingcheng
		ro.shangjiamingcheng = true;

		ruleForm.minsubianhao = this.getUUID()
		ro.minsubianhao = true;
		var fangjianleixingRefParams = {}
		// 下拉框
		await api.get('option/fangjianleixing/fangjianleixing',fangjianleixingRefParams).then(rs=>{
			let fangjianleixingOptions = rs.data
			fangjianleixingOptions.unshift("请选择房间类型");
			let fangjianleixingIndex = 0
			if(ruleForm.fangjianleixing) {
				for(let x in fangjianleixingOptions) {
					if(fangjianleixingOptions[x] == ruleForm.fangjianleixing) {
						fangjianleixingIndex = Number(x)
					}
				}
			}
			this.setData({
				fangjianleixingOptions: fangjianleixingOptions,
				fangjianleixingIndex: fangjianleixingIndex
			})
		})
		// 自定义下拉框值
		let fangjianzhuangtaiOptions = "已预订,可预订".split(',')
		fangjianzhuangtaiOptions.unshift("请选择房间状态");
		let fangjianzhuangtaiIndex = 0
		if(ruleForm.fangjianzhuangtai) {
			for(let x in fangjianzhuangtaiOptions) {
				if(fangjianzhuangtaiOptions[x] == ruleForm.fangjianzhuangtai) {
					fangjianzhuangtaiIndex = Number(x)
				}
			}
		}
		this.setData({
			fangjianzhuangtaiOptions: fangjianzhuangtaiOptions,
			fangjianzhuangtaiIndex: fangjianzhuangtaiIndex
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
			await api.get('minsuxinxi/info/' + options.id).then(res=>{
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
				if(o=='tupian'){
					ruleForm.tupian = obj[o].split(",")[0];
					ro.tupian = true;
					continue;
				}
				if(o=='fangjianleixing'){
					ruleForm.fangjianleixing = obj[o];
					for(let x in this.data.fangjianleixingOptions) {
						if(this.data.fangjianleixingOptions[x] == ruleForm.fangjianleixing) {
							this.setData({
								fangjianleixingIndex: Number(x)
							})
						}
					}
					ro.fangjianleixing = true;
					continue;
				}
				if(o=='minsuweizhi'){
					ruleForm.minsuweizhi = obj[o];
					ro.minsuweizhi = true;
					continue;
				}
				if(o=='fangjianzhuangtai'){
					ruleForm.fangjianzhuangtai = obj[o];
					for(let x in this.data.fangjianzhuangtaiOptions) {
						if(this.data.fangjianzhuangtaiOptions[x] == ruleForm.fangjianzhuangtai) {
							this.setData({
								fangjianzhuangtaiIndex: Number(x)
							})
						}
					}
					ro.fangjianzhuangtai = true;
					continue;
				}
				if(o=='jiage'){
					ruleForm.jiage = obj[o];
					ro.jiage = true;
					continue;
				}
				if(o=='fangjiansheshi'){
					ruleForm.fangjiansheshi = obj[o];
					ro.fangjiansheshi = true;
					continue;
				}
				if(o=='fangjianjianjie'){
					ruleForm.fangjianjianjie = obj[o];
					ro.fangjianjianjie = true;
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
				if(o=='reduciblenum'){
					ruleForm.reduciblenum = obj[o];
					ro.reduciblenum = true;
					continue;
				}
				if(o=='clicktime'){
					ruleForm.clicktime = obj[o];
					ro.clicktime = true;
					continue;
				}
				if(o=='clicknum'){
					ruleForm.clicknum = obj[o];
					ro.clicknum = true;
					continue;
				}
				if(o=='storeupnum'){
					ruleForm.storeupnum = obj[o];
					ro.storeupnum = true;
					continue;
				}
			}
		}
		this.setData({
			user: user,
			ro: ro,
			ruleForm: ruleForm,
			userid: wx.getStorageSync("appUserid"),
			[`ruleForm.reduciblenum`]: utils.getCurDate(),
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
		if(this.data.fangjianleixingIndex==0) {
			this.data.ruleForm.fangjianleixing = ''
		}
		if(this.data.fangjianzhuangtaiIndex==0) {
			this.data.ruleForm.fangjianzhuangtai = ''
		}
		if(this.data.ruleForm.minsubianhao){
			this.data.ruleForm.minsubianhao = String(this.data.ruleForm.minsubianhao)
		}
		//跨表计算判断
		var obj;
		if((!this.data.ruleForm.minsumingcheng)){
			utils.msg(`民宿名称不能为空`);
			return
		}
		if((!this.data.ruleForm.fangjianleixing)){
			utils.msg(`房间类型不能为空`);
			return
		}
		if((!this.data.ruleForm.minsuweizhi)){
			utils.msg(`民宿位置不能为空`);
			return
		}
		if((!this.data.ruleForm.jiage)){
			utils.msg(`价格/天不能为空`);
			return
		}
		if(this.data.ruleForm.jiage&&(!validate.isNumber(this.data.ruleForm.jiage))){
			utils.msg(`价格/天应输入数字`);
			return
		}
		if(this.data.ruleForm.clicknum&&(!validate.isIntNumer(this.data.ruleForm.clicknum))){
			utils.msg(`点击次数应输入整数`);
			return
		}
		if(this.data.ruleForm.storeupnum&&(!validate.isIntNumer(this.data.ruleForm.storeupnum))){
			utils.msg(`收藏数应输入整数`);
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
			await api.get('minsuxinxi/list',params).then(rs=>{
				crossoptnum2 = rs.data.total
			})
		}
		if (crossoptnum2&&crossoptnum2 >= crossoptnum) {
			utils.msg(wx.getStorageSync('tips'));
			wx.removeStorageSync('crossCleanType');
			return false;
		}
		let oet = {}
		let url = 'minsuxinxi/add'
		if(this.data.ruleForm.id){
			url = 'minsuxinxi/update'
		}
		await api.post(url, this.data.ruleForm).then(async oet=>{
			if(this.data.cross){
				wx.setStorageSync('crossCleanType',true);
			}
			utils.msgBack('提交成功');
		})
	},
	// 统计图：房间类型占比
	async chartClick1() {
		let res = null
		await api.get('minsuxinxi/group/fangjianleixing').then(rs=>{
			res = rs.data
		})
		let opts1 = {}
		let chartData1 = {}
		let xAxis = [];
		let yAxis = [];
		let pArray = []
		for(let i=0;i<res.length;i++){
			xAxis.push(res[i]['fangjianleixing']);
			yAxis.push(parseFloat((res[i].total)));
			pArray.push({
				value: parseFloat((res[i].total)),
				name: res[i]['fangjianleixing']
			})
		}
		opts1 = {
			color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
			padding: [5,5,5,5],
			enableScroll: false,
			extra: {
				pie: {
					activeOpacity: 0.5,
					activeRadius: 10,
					offsetAngle: 0,
					labelWidth: 15,
					border: false,
					borderWidth: 3,
					borderColor: "#FFFFFF"
				}
			}
		}
		chartData1 = {
			series: [
				{
					data: pArray
				}
			]
		};
		this.setData({
			opts1: opts1,
			chartData1: chartData1,
			chartType1: true,
		})
	},
	// 统计图：民宿浏览量
	async chartClick2() {
		let res = null
		await api.get('minsuxinxi/value/fangjianleixing/clicknum').then(rs=>{
			res = rs.data
		})
		let opts2 = {}
		let chartData2 = {}
		let xAxis = [];
		let yAxis = [];
		let pArray = []
		for(let i=0;i<res.length;i++){
			xAxis.push(res[i]['fangjianleixing']);
			yAxis.push(parseFloat((res[i].total)));
			pArray.push({
				value: parseFloat((res[i].total)),
				name: res[i]['fangjianleixing']
			})
		}
		opts2 = {
			color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
			padding: [15,30,0,5],
			enableScroll: false,
			xAxis: {
				boundaryGap: "justify",
				disableGrid: false,
				min: 0,
				axisLine: false,
				max: 40
			},
			legend: {
				show: false
			},
			yAxis: {},
			extra: {
				bar: {
					type: "group",
					width: 30,
					meterBorde: 1,
					meterFillColor: "#FFFFFF",
					activeBgColor: "#000000",
					activeBgOpacity: 0.08,
					linearType: "custom",
					barBorderCircle: true,
					seriesGap: 2,
					categoryGap: 2
				}
			}
		}
		chartData2 = {
			categories: xAxis,
			series: [
				{
					data: yAxis
				}
			]
		};
		this.setData({
			opts2: opts2,
			chartData2: chartData2,
			chartType2: true,
		})
	},
})