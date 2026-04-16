<template>
<view class="content">
	<view class="register-box" :style="{'backgroundImage': indexBgUrl?`url(${$base.url + indexBgUrl})`:''}">
		<view :style='{"border":"0px solid #ffffff","padding":"48rpx 48rpx 24rpx 48rpx","margin":"0","borderRadius":"20rpx","textAlign":"center","background":"none","display":"block","width":"100%","position":"relative","height":"auto"}'>
			<image :style='{"margin":"0 auto 24rpx auto","borderRadius":"8rpx","top":"-220rpx","left":"40%","display":"none","width":"160rpx","position":"absolute","height":"160rpx"}' :src="indexLogoUrl?($base.url + indexLogoUrl):'http://codegen.caihongy.cn/20241110/fb3701a50e5b4b859d96f84453ffd375.jpg'" mode="aspectFill"></image>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">账号：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.zhanghao" v-model="ruleForm.zhanghao"  type="text"  class="uni-input" name="" placeholder="账号" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">密码：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.mima" v-model="ruleForm.mima" type="password"  class="uni-input" name="" placeholder="密码" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">确认密码：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' v-model="ruleForm.mima2" type="password" class="uni-input" name="" placeholder="确认密码" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" @tap="yonghutouxiangTap" class="">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">头像：</view>
				<image :style='{"width":"120rpx","margin":"0px 0 0 10rpx","borderRadius":"8rpx","objectFit":"cover","display":"block","height":"80rpx"}' v-if="ruleForm.touxiang" class="avator" :src="baseUrl+ruleForm.touxiang" mode=""></image>
				<image :style='{"width":"120rpx","margin":"0px 0 0 10rpx","borderRadius":"8rpx","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">姓名：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.xingming" v-model="ruleForm.xingming"  type="text"  class="uni-input" name="" placeholder="姓名" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">性别：</view>
				<picker :style='{"border":"0px solid #1ccb96","margin":"0","borderRadius":"20rpx","alignItems":"center","background":"none","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" :disabled="ro.xingbie" @change="yonghuxingbieChange" :value="yonghuxingbieIndex" :range="yonghuxingbieOptions">
					<view>
						<view :style='{"border":"0px solid #23baf7","padding":"0 20rpx","color":"#666","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' class="uni-input">{{ruleForm.xingbie?ruleForm.xingbie:"请选择性别"}}</view>
					</view>
				</picker>
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">手机：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.shouji" v-model="ruleForm.shouji"  type="text"  class="uni-input" name="" placeholder="手机" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='yonghu'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">年龄：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.nianling" v-model="ruleForm.nianling"  type="text"  class="uni-input" name="" placeholder="年龄" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">商家账号：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.shangjiazhanghao" v-model="ruleForm.shangjiazhanghao"  type="text"  class="uni-input" name="" placeholder="商家账号" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">密码：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.mima" v-model="ruleForm.mima" type="password"  class="uni-input" name="" placeholder="密码" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">确认密码：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' v-model="ruleForm.mima2" type="password" class="uni-input" name="" placeholder="确认密码" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">商家名称：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.shangjiamingcheng" v-model="ruleForm.shangjiamingcheng"  type="text"  class="uni-input" name="" placeholder="商家名称" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">负责人：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.fuzeren" v-model="ruleForm.fuzeren"  type="text"  class="uni-input" name="" placeholder="负责人" />
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" @tap="shangjiazizhicailiaoTap" class="">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">资质材料：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' v-if="ruleForm.zizhicailiao"  v-model="baseUrl+ruleForm.zizhicailiao" placeholder="资质材料"></input>
				<image :style='{"width":"120rpx","margin":"0px 0 0 10rpx","borderRadius":"8rpx","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" @tap="shangjiatouxiangTap" class="">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">头像：</view>
				<image :style='{"width":"120rpx","margin":"0px 0 0 10rpx","borderRadius":"8rpx","objectFit":"cover","display":"block","height":"80rpx"}' v-if="ruleForm.touxiang" class="avator" :src="baseUrl+ruleForm.touxiang" mode=""></image>
				<image :style='{"width":"120rpx","margin":"0px 0 0 10rpx","borderRadius":"8rpx","objectFit":"cover","display":"block","height":"80rpx"}' v-else class="avator" src="../../static/gen/upload.png" mode=""></image>
			</view>
			<view :style='{"border":"2rpx solid #1ccb96","margin":"0 0 40rpx 0","borderRadius":"20rpx","alignItems":"center","background":"#ffffff80","display":"flex","width":"100%","height":"auto"}' v-if="tableName=='shangjia'" class="uni-form-item uni-column">
				<view :style='{"color":"#1ccb96","borderRadius":"20rpx","textAlign":"center","background":"none","width":"auto","lineHeight":"60rpx","fontSize":"28rpx","minWidth":"160rpx"}' class="label">商家电话：</view>
				<input :style='{"border":"0px solid #23baf7","padding":"0px 24rpx","margin":"0px","color":"#333","borderRadius":"20rpx","textAlign":"left","flex":"1","background":"none","fontSize":"28rpx","lineHeight":"80rpx","height":"80rpx"}' :disabled="ro.shangjiadianhua" v-model="ruleForm.shangjiadianhua"  type="text"  class="uni-input" name="" placeholder="商家电话" />
			</view>
			<button :style='{"border":"0","padding":"0 40rpx","margin":"24rpx 0 24rpx 0","color":"#fff","borderRadius":"20rpx","background":"#1ccb96","display":"inline-block","width":"100%","lineHeight":"88rpx","fontSize":"36rpx","minWidth":"200rpx","height":"88rpx"}' class="btn-submit" @tap="register" type="primary">注册</button>
			
			<view class="idea1" :style='{"width":"100%","background":"red","display":"none","height":"80rpx"}'>idea1</view>
			<view class="idea2" :style='{"width":"100%","background":"red","display":"none","height":"80rpx"}'>idea2</view>
			<view class="idea3" :style='{"width":"100%","background":"red","display":"none","height":"80rpx"}'>idea3</view>
		</view>
	</view>
</view>
</template>

<script>
	import multipleSelect from "@/components/momo-multipleSelect/momo-multipleSelect";
	export default {
		data() {
			return {
				yonghuxingbieOptions: [],
				yonghuxingbieIndex: 0,
				ruleForm: {
				zhanghao: '',
				mima: '',
				touxiang: '',
				xingming: '',
				xingbie: '',
				shouji: '',
				nianling: '',
				shhf: '',
				shangjiazhanghao: '',
				mima: '',
				shangjiamingcheng: '',
				fuzeren: '',
				zizhicailiao: '',
				touxiang: '',
				shangjiadianhua: '',
				shhf: '',
				},
				ro: {},
				tableName:"",
				indexBgUrl: '',
				indexLogoUrl: '',
			}
		},
		components: {
			multipleSelect
		},
		computed: {
			baseUrl() {
				return this.$base.url;
			},
		},
		async onLoad() {
			let res = [];
			let table = uni.getStorageSync("loginTable");
			this.tableName = table;

			if(this.tableName=='yonghu'){
				// 自定义下拉框值
				this.yonghuxingbieOptions = "男,女".split(',');
				this.ruleForm.xingbie=this.yonghuxingbieOptions[0]
				this.ro = {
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
			}
			if(this.tableName=='shangjia'){
				this.ro = {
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
			}
			
			this.styleChange()
		},
		methods: {

			yonghutouxiangTap() {
				if(this.ro.touxiang) {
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
				if(this.ro.zizhicailiao) {
					return false
				}
				let _this = this;
				this.$api.upload(function(res) {
					_this.ruleForm.zizhicailiao = 'upload/' + res.file;
					_this.$forceUpdate();
				});
			},
			shangjiatouxiangTap() {
				if(this.ro.touxiang) {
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

			async styleChange() {
				let rs = await this.$api.getPublic('config/info?name=appRegisterBackgroudImg')
				this.indexBgUrl = rs.data?rs.data.value:''
				rs = await this.$api.getPublic('config/info?name=appRegLogo')
				this.indexLogoUrl = rs.data?rs.data.value:''
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			// 注册
			async register() {
				
				if((!this.ruleForm.zhanghao) && `yonghu` == this.tableName){
					this.$utils.msg(`账号不能为空`);
					return
				}
				if((!this.ruleForm.mima) && `yonghu` == this.tableName){
					this.$utils.msg(`密码不能为空`);
					return
				}
				if(`yonghu` == this.tableName && (this.ruleForm.mima!=this.ruleForm.mima2)){
					this.$utils.msg(`两次密码输入不一致`);
					return
				}
				if((!this.ruleForm.xingming) && `yonghu` == this.tableName){
					this.$utils.msg(`姓名不能为空`);
					return
				}
				if((!this.ruleForm.shouji) && `yonghu` == this.tableName){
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
				if((!this.ruleForm.shangjiazhanghao) && `shangjia` == this.tableName){
					this.$utils.msg(`商家账号不能为空`);
					return
				}
				if((!this.ruleForm.mima) && `shangjia` == this.tableName){
					this.$utils.msg(`密码不能为空`);
					return
				}
				if(`shangjia` == this.tableName && (this.ruleForm.mima!=this.ruleForm.mima2)){
					this.$utils.msg(`两次密码输入不一致`);
					return
				}
				if((!this.ruleForm.shangjiamingcheng) && `shangjia` == this.tableName){
					this.$utils.msg(`商家名称不能为空`);
					return
				}
				if((!this.ruleForm.zizhicailiao) && `shangjia` == this.tableName){
					this.$utils.msg(`资质材料不能为空`);
					return
				}
				if((!this.ruleForm.touxiang) && `shangjia` == this.tableName){
					this.$utils.msg(`头像不能为空`);
					return
				}
				if(`shangjia` == this.tableName && this.ruleForm.shangjiadianhua&&(!this.$validate.isMobile(this.ruleForm.shangjiadianhua))){
					this.$utils.msg(`商家电话应输入手机格式`);
					return
				}
				await this.$api.register(`${this.tableName}`, this.ruleForm);
				this.$utils.msgBack('注册成功');;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		min-height: calc(100vh - 44px);
		box-sizing: border-box;
	}
	.register-box{
		padding: 24rpx;
		align-content: center;
		background: url(http://codegen.caihongy.cn/20251205/35b6d7e2066e4b9c943670d1e29b86d6.jpg) no-repeat center top / 100% 100%,#fff;
		display: flex;
		width: 100%;
		min-height: 100vh;
		align-items: center;
		flex-wrap: wrap;
		height: auto;
	}
</style>
