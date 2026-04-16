<template>
<view class="content">
	<view class="box" :style='{"minHeight":"100vh","width":"100%","padding":"48rpx 24rpx 48rpx 24rpx","position":"relative","background":"#e8f1ed","height":"auto"}'>
		<view :style='{"width":"100%","padding":"40rpx","background":"#fff","display":"block","height":"auto"}'>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='yonghu'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>账号</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.zhanghao"  v-model="ruleForm.zhanghao" placeholder="账号"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='yonghu'" @tap="yonghutouxiangTap" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>头像</view>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' v-if="ruleForm.touxiang" style="margin: 0;" class="avator" :src="baseUrl+ruleForm.touxiang" mode=""></image>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" style="margin: 0;" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='yonghu'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>姓名</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.xingming"  v-model="ruleForm.xingming" placeholder="姓名"></input>
			</view>
			<view v-if="tableName=='yonghu'" :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' class=" select">
				<view :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}' class="title">性别</view>
				<picker :style='{"width":"100%","flex":"1","height":"auto"}' :disabled="ro.xingbie" @change="yonghuxingbieChange" :value="yonghuxingbieIndex" :range="yonghuxingbieOptions">
					<view :style='{"width":"100%","lineHeight":"80rpx","fontSize":"30rpx","color":"#1ccb96"}' class="uni-input picker-select-input">{{ruleForm.xingbie?ruleForm.xingbie:"请选择性别"}}</view>
				</picker>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='yonghu'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>手机</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shouji"  v-model="ruleForm.shouji" placeholder="手机"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='yonghu'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>年龄</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.nianling"  v-model="ruleForm.nianling" placeholder="年龄"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>商家账号</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shangjiazhanghao"  v-model="ruleForm.shangjiazhanghao" placeholder="商家账号"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>商家名称</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shangjiamingcheng"  v-model="ruleForm.shangjiamingcheng" placeholder="商家名称"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>负责人</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.fuzeren"  v-model="ruleForm.fuzeren" placeholder="负责人"></input>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" @tap="shangjiazizhicailiaoTap" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>资质材料</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' v-if="ruleForm.zizhicailiao" v-model="ruleForm.zizhicailiao" placeholder="资质材料"></input>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" @tap="shangjiatouxiangTap" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>头像</view>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' v-if="ruleForm.touxiang" style="margin: 0;" class="avator" :src="baseUrl+ruleForm.touxiang" mode=""></image>
				<image :style='{"width":"80rpx","borderRadius":"100%","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" style="margin: 0;" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"padding":"12rpx 40rpx","margin":"0 0 40rpx 0","borderColor":"#1ccb9690","alignItems":"center","borderRadius":"0","borderWidth":"2rpx","background":"none","display":"flex","width":"100%","borderStyle":"dotted","height":"auto"}' v-if="tableName=='shangjia'" class="">
				<view class="title" :style='{"padding":"0 20rpx 0 0","whiteSpace":"nowrap","color":"#666","textAlign":"right","width":"auto","lineHeight":"80rpx","fontSize":"30rpx","fontWeight":"500"}'>商家电话</view>
				<input :style='{"border":"0","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"8rpx","flex":"1","background":"none","fontSize":"30rpx","height":"80rpx"}' :disabled="ro.shangjiadianhua"  v-model="ruleForm.shangjiadianhua" placeholder="商家电话"></input>
			</view>
			<view :style='{"padding":"0","margin":"40rpx 0 0 0","flexWrap":"wrap","display":"flex","width":"100%","justifyContent":"center","height":"auto"}' class="btn">
				<button @tap="update()" class="cu-btn lg" :style='{"border":"0","padding":"0 20rpx 0 20rpx","margin":"0 20rpx 20rpx 20rpx","color":"#fff","borderRadius":"0px","background":"#1ccb96","width":"250rpx","lineHeight":"80rpx","fontSize":"32rpx","height":"80rpx"}'>保存</button>
				<button @tap="logout()" class="cu-btn lg" :style='{"border":"2rpx solid #1ccb96","padding":"0 20rpx 0 20rpx","margin":"0 20rpx 20rpx 20rpx","color":"#1ccb96","borderRadius":"0px","background":"none","width":"250rpx","lineHeight":"80rpx","fontSize":"32rpx","height":"80rpx"}'>退出登录</button>
			</view>
		</view>
	</view>
</view>
</template>

<script>

	import xiaEditor from '@/components/xia-editor/xia-editor';
	import multipleSelect from "@/components/momo-multipleSelect/momo-multipleSelect";
	export default {
		data() {
			return {
				ruleForm: {
				},
				tableName:"",
				ro: {},
				yonghuxingbieOptions: [],
				yonghuxingbieIndex: 0,
			}
		},
		components: {
			multipleSelect,
			xiaEditor
		},
		computed: {
			baseUrl() {
				return this.$base.url;
			}
		},
		async onLoad() {
			let table = uni.getStorageSync("nowTable");
			let that = this
			let res = {}
			this.tableName = table;
			this.getSession()
			if(this.tableName=='yonghu'){
				// 自定义下拉框值
				this.yonghuxingbieOptions = "男,女".split(',');
				this.yonghuxingbieOptions.forEach((item, index) => {
					if(item==this.ruleForm.xingbie) {
						this.yonghuxingbieIndex = index;
					}
				});
				this.ro = {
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
			if(this.tableName=='shangjia'){
				this.ro = {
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
			this.styleChange()
			this.$forceUpdate()
		},
		methods: {
			async getSession(){
				let res = await this.$api.session(this.tableName)
				this.ruleForm = res.data;
				uni.setStorageSync('userSession',JSON.stringify(res.data))
			},
			yonghutouxiangTap() {
				if(this.ro.touxiang){
					return false
				}
				let _this = this;
				this.$api.upload(function(res) {
					_this.ruleForm.touxiang = 'upload/' + res.file;
					_this.$forceUpdate();
				});
			},
			// 下拉变化
			yonghuxingbieChange(e) {
				this.yonghuxingbieIndex = e.target.value
				this.ruleForm.xingbie = this.yonghuxingbieOptions[this.yonghuxingbieIndex]
			},
			shangjiazizhicailiaoTap() {
				if(this.ro.zizhicailiao){
					return false
				}
				let _this = this;
				this.$api.upload(function(res) {
					_this.ruleForm.zizhicailiao = 'upload/' + res.file;
					_this.$forceUpdate();
				});
			},
			shangjiatouxiangTap() {
				if(this.ro.touxiang){
					return false
				}
				let _this = this;
				this.$api.upload(function(res) {
					_this.ruleForm.touxiang = 'upload/' + res.file;
					_this.$forceUpdate();
				});
			},

			toggleTab(str,str1) {
				if(this.ro[str1]){
					return false
				}
				this.$refs[str + str1].show();
			},

			styleChange() {
				this.$nextTick(()=>{
					// document.querySelectorAll('. .uni-input-input').forEach(el=>{
					//   el.style.backgroundColor = this.userInfoForm.list.input.backgroundColor
					// })
				})
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			logout() {
				uni.clearStorageSync()
				this.$utils.jump('../login/login');
			},
			// 注册
			async update() {
				if(`yonghu` == this.tableName&&(!this.ruleForm.zhanghao)){
					this.$utils.msg(`账号不能为空`);
					return
				}
				if(`yonghu` == this.tableName&&(!this.ruleForm.mima)){
					this.$utils.msg(`密码不能为空`);
					return
				}
				if(`yonghu` == this.tableName&&(!this.ruleForm.xingming)){
					this.$utils.msg(`姓名不能为空`);
					return
				}
				if(`yonghu` == this.tableName&&(!this.ruleForm.shouji)){
					this.$utils.msg(`手机不能为空`);
					return
				}
				if(`yonghu` == this.tableName && this.ruleForm.shouji&&(!this.$validate.isMobile(this.ruleForm.shouji))){
					this.$utils.msg(`手机应输入手机格式`);
					return
				}
				if(`yonghu` == this.tableName && this.ruleForm.nianling&&(!this.$validate.isIntNumer(this.ruleForm.nianling))){
					this.$utils.msg(`年龄应输入整数`);
					return
				}
				if(`shangjia` == this.tableName&&(!this.ruleForm.shangjiazhanghao)){
					this.$utils.msg(`商家账号不能为空`);
					return
				}
				if(`shangjia` == this.tableName&&(!this.ruleForm.mima)){
					this.$utils.msg(`密码不能为空`);
					return
				}
				if(`shangjia` == this.tableName&&(!this.ruleForm.shangjiamingcheng)){
					this.$utils.msg(`商家名称不能为空`);
					return
				}
				if(`shangjia` == this.tableName&&(!this.ruleForm.zizhicailiao)){
					this.$utils.msg(`资质材料不能为空`);
					return
				}
				if(`shangjia` == this.tableName&&(!this.ruleForm.touxiang)){
					this.$utils.msg(`头像不能为空`);
					return
				}
				if(`shangjia` == this.tableName && this.ruleForm.shangjiadianhua&&(!this.$validate.isMobile(this.ruleForm.shangjiadianhua))){
					this.$utils.msg(`商家电话应输入手机格式`);
					return
				}
				let table = uni.getStorageSync("nowTable");
				await this.$api.update(table, this.ruleForm);
				this.$utils.msgBack('修改成功');;
				this.getSession()
			},
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}
</style>
