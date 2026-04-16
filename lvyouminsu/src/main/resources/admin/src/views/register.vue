<template>
	<div>
		<div class="register-container" :style="{'backgroundImage': indexBgUrl?`url(${$base.url + indexBgUrl})`:''}">
			<el-form v-if="pageFlag=='register'" ref="ruleForm" class="rgs-form animate__animated animate__" :model="ruleForm" :rules="rules">
				<div class="rgs-form2">
					<div class="title">基于微信小程序的旅游民宿管理系统</div>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('zhanghao')?'required':''">账号：</div>
						<el-input  v-model="ruleForm.zhanghao" :readonly="ro.zhanghao" autocomplete="off" placeholder="账号"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('mima')?'required':''">密码：</div>
						<el-input  v-model="ruleForm.mima" :readonly="ro.mima" autocomplete="off" placeholder="密码"  type="password"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('mima')?'required':''">确认密码：</div>
						<el-input  v-model="ruleForm.mima2" autocomplete="off" placeholder="确认密码" type="password" :readonly="ro.mima" />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('touxiang')?'required':''">头像：</div>
						<file-upload
							tip="点击上传头像"
							action="file/upload"
							:limit="3"
							:multiple="true"
							:fileUrls="ruleForm.touxiang?ruleForm.touxiang:''"
							@change="yonghutouxiangUploadChange"
						></file-upload>
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('xingming')?'required':''">姓名：</div>
						<el-input  v-model="ruleForm.xingming" :readonly="ro.xingming" autocomplete="off" placeholder="姓名"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('xingbie')?'required':''">性别：</div>
						<el-select filterable v-model="ruleForm.xingbie" placeholder="请选择性别" :disabled="ro.xingbie">
							<el-option
								v-for="(item,index) in yonghuxingbieOptions"
								v-bind:key="index"
								:label="item"
								:value="item">
							</el-option>
						</el-select>
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('shouji')?'required':''">手机：</div>
						<el-input  v-model="ruleForm.shouji" :readonly="ro.shouji" autocomplete="off" placeholder="手机"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='yonghu'">
						<div class="lable" :class="changeRules('nianling')?'required':''">年龄：</div>
						<el-input  v-model.number="ruleForm.nianling" :readonly="ro.nianling" autocomplete="off" placeholder="年龄"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('shangjiazhanghao')?'required':''">商家账号：</div>
						<el-input  v-model="ruleForm.shangjiazhanghao" :readonly="ro.shangjiazhanghao" autocomplete="off" placeholder="商家账号"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('mima')?'required':''">密码：</div>
						<el-input  v-model="ruleForm.mima" :readonly="ro.mima" autocomplete="off" placeholder="密码"  type="password"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('mima')?'required':''">确认密码：</div>
						<el-input  v-model="ruleForm.mima2" autocomplete="off" placeholder="确认密码" type="password" :readonly="ro.mima" />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('shangjiamingcheng')?'required':''">商家名称：</div>
						<el-input  v-model="ruleForm.shangjiamingcheng" :readonly="ro.shangjiamingcheng" autocomplete="off" placeholder="商家名称"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('fuzeren')?'required':''">负责人：</div>
						<el-input  v-model="ruleForm.fuzeren" :readonly="ro.fuzeren" autocomplete="off" placeholder="负责人"  type="text"  />
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('zizhicailiao')?'required':''">资质材料：</div>
						<file-upload
							tip="点击上传资质材料"
							action="file/upload"
							:limit="3"
							:type="3"
							:multiple="true"
							:fileUrls="ruleForm.zizhicailiao?ruleForm.zizhicailiao:''"
							@change="shangjiazizhicailiaoUploadChange"
						></file-upload>
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('touxiang')?'required':''">头像：</div>
						<file-upload
							tip="点击上传头像"
							action="file/upload"
							:limit="3"
							:multiple="true"
							:fileUrls="ruleForm.touxiang?ruleForm.touxiang:''"
							@change="shangjiatouxiangUploadChange"
						></file-upload>
					</el-form-item>
					<el-form-item class="list-item" v-if="tableName=='shangjia'">
						<div class="lable" :class="changeRules('shangjiadianhua')?'required':''">商家电话：</div>
						<el-input  v-model="ruleForm.shangjiadianhua" :readonly="ro.shangjiadianhua" autocomplete="off" placeholder="商家电话"  type="text"  />
					</el-form-item>
					<div class="register-btn">
						<div class="register-btn1">
							<button type="button" class="r-btn" @click="login()">注册</button>
						</div>
						<div class="register-btn2">
							<div class="r-login" @click="close()">取消</div>
						</div>
					</div>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script>
	import 'animate.css'
export default {
	data() {
		return {
			ruleForm: {
			},
			forgetForm: {},
            pageFlag : '',
			tableName:"",
			rules: {},
			ro: {},
            yonghuxingbieOptions: [],
			indexBgUrl: '',
		};
	},
	mounted(){
		this.pageFlag = this.$route.query.pageFlag
		if(this.$route.query.pageFlag=='register'){
			
			let table = this.$storage.get("loginTable");
			this.tableName = table;
			if(this.tableName=='yonghu'){
				this.ruleForm = {
					zhanghao: '',
					mima: '',
					touxiang: '',
					xingming: '',
					xingbie: '',
					shouji: '',
					nianling: '',
					sfsh: '',
					shhf: '',
				}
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
				this.ruleForm = {
					shangjiazhanghao: '',
					mima: '',
					shangjiamingcheng: '',
					fuzeren: '',
					zizhicailiao: '',
					touxiang: '',
					shangjiadianhua: '',
					sfsh: '',
					shhf: '',
				}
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
			if ('yonghu' == this.tableName) {
				this.rules.zhanghao = [{ required: true, message: '请输入账号', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.rules.mima = [{ required: true, message: '请输入密码', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.rules.xingming = [{ required: true, message: '请输入姓名', trigger: 'blur' }]
			}
			if ('yonghu' == this.tableName) {
				this.rules.shouji = [{ required: true, message: '请输入手机', trigger: 'blur' }]
			}
			if ('shangjia' == this.tableName) {
				this.rules.shangjiazhanghao = [{ required: true, message: '请输入商家账号', trigger: 'blur' }]
			}
			if ('shangjia' == this.tableName) {
				this.rules.mima = [{ required: true, message: '请输入密码', trigger: 'blur' }]
			}
			if ('shangjia' == this.tableName) {
				this.rules.shangjiamingcheng = [{ required: true, message: '请输入商家名称', trigger: 'blur' }]
			}
			if ('shangjia' == this.tableName) {
				this.rules.zizhicailiao = [{ required: true, message: '请输入资质材料', trigger: 'blur' }]
			}
			if ('shangjia' == this.tableName) {
				this.rules.touxiang = [{ required: true, message: '请输入头像', trigger: 'blur' }]
			}
			this.yonghuxingbieOptions = "男,女".split(',')
		}
	},
	created() {
		this.$http.get('config/info?name=bRegisterBackgroundImg',).then(rs=>{this.indexBgUrl = rs.data.data?rs.data.data.value:''})
	},
	destroyed() {
		  	},
	methods: {
		changeRules(name){
			if(this.rules[name]){
				return true
			}
			return false
		},
		// 获取uuid
		getUUID () {
			return new Date().getTime();
		},
		close(){
			this.$router.push({ path: "/login" });
		},
        yonghutouxiangUploadChange(fileUrls) {
            this.ruleForm.touxiang = fileUrls;
        },
        shangjiazizhicailiaoUploadChange(fileUrls) {
            this.ruleForm.zizhicailiao = fileUrls;
        },
        shangjiatouxiangUploadChange(fileUrls) {
            this.ruleForm.touxiang = fileUrls;
        },

        // 多级联动参数


		// 注册
		login() {
			var url=this.tableName+"/register";
			  if(this.tableName=='yonghu'){
				  this.ruleForm.sfsh = '待审核'
			  }
			if((!this.ruleForm.zhanghao) && `yonghu` == this.tableName){
				this.$message.error(`账号不能为空`);
				return
			}
			if((!this.ruleForm.mima) && `yonghu` == this.tableName){
				this.$message.error(`密码不能为空`);
				return
			}
			if((this.ruleForm.mima!=this.ruleForm.mima2) && `yonghu` == this.tableName){
				this.$message.error(`两次密码输入不一致`);
				return
			}
            if(this.ruleForm.touxiang!=null) {
                this.ruleForm.touxiang = this.ruleForm.touxiang.replace(new RegExp(this.$base.url,"g"),"");
            }
			if((!this.ruleForm.xingming) && `yonghu` == this.tableName){
				this.$message.error(`姓名不能为空`);
				return
			}
			if((!this.ruleForm.shouji) && `yonghu` == this.tableName){
				this.$message.error(`手机不能为空`);
				return
			}
			if(`yonghu` == this.tableName && this.ruleForm.shouji &&(!this.$validate.isMobile(this.ruleForm.shouji))){
				this.$message.error(`手机应输入手机格式`);
				return
			}
			if(`yonghu` == this.tableName && this.ruleForm.nianling &&(!this.$validate.isIntNumer(this.ruleForm.nianling))){
				this.$message.error(`年龄应输入整数`);
				return
			}
			  if(this.tableName=='shangjia'){
				  this.ruleForm.sfsh = '待审核'
			  }
			if((!this.ruleForm.shangjiazhanghao) && `shangjia` == this.tableName){
				this.$message.error(`商家账号不能为空`);
				return
			}
			if((!this.ruleForm.mima) && `shangjia` == this.tableName){
				this.$message.error(`密码不能为空`);
				return
			}
			if((this.ruleForm.mima!=this.ruleForm.mima2) && `shangjia` == this.tableName){
				this.$message.error(`两次密码输入不一致`);
				return
			}
			if((!this.ruleForm.shangjiamingcheng) && `shangjia` == this.tableName){
				this.$message.error(`商家名称不能为空`);
				return
			}
            if(this.ruleForm.zizhicailiao!=null) {
                this.ruleForm.zizhicailiao = this.ruleForm.zizhicailiao.replace(new RegExp(this.$base.url,"g"),"");
            }
			if((!this.ruleForm.zizhicailiao) && `shangjia` == this.tableName){
				this.$message.error(`资质材料不能为空`);
				return
			}
            if(this.ruleForm.touxiang!=null) {
                this.ruleForm.touxiang = this.ruleForm.touxiang.replace(new RegExp(this.$base.url,"g"),"");
            }
			if((!this.ruleForm.touxiang) && `shangjia` == this.tableName){
				this.$message.error(`头像不能为空`);
				return
			}
			if(`shangjia` == this.tableName && this.ruleForm.shangjiadianhua &&(!this.$validate.isMobile(this.ruleForm.shangjiadianhua))){
				this.$message.error(`商家电话应输入手机格式`);
				return
			}
			this.$http({
				url: url,
				method: "post",
				data:this.ruleForm
			}).then(({ data }) => {
				if (data && data.code === 0) {
					this.$message({
						message: "注册成功",
						type: "success",
						duration: 1500,
						onClose: () => {
							this.$router.replace({ path: "/login" });
						}
					});
				} else {
					this.$message.error(data.msg);
				}
			});
		},
	}
};
</script>

<style lang="scss" scoped>
.register-container {
	position: relative;
	background: url(http://codegen.caihongy.cn/20260116/e127732ac6404ee99c43a61253ebb4c4.jpg) no-repeat center center / 100% 100%;
	background-repeat: no-repeat;
	background-size: cover !important;
	background: url(http://codegen.caihongy.cn/20260116/e127732ac6404ee99c43a61253ebb4c4.jpg) no-repeat center center / 100% 100%;
	display: flex;
	width: 100%;
	min-height: 100vh;
	justify-content: center;
	align-items: center;
	background-position: center bottom;
	position: realtive;
	.rgs-form {
		.rgs-form2 {
		padding: 30px 0;
		margin: 0 auto;
		background: none;
		width: 666px;
		}
		border-radius: 10px;
		padding: 20px 0px 20px;
		margin: 0 auto;
		z-index: 1;
		flex-direction: column;
		background: none;
		display: flex;
		width: 100%;
		align-items: center;
		flex-wrap: wrap;
		height: auto;
		.title {
			margin: 10px auto 20px;
			text-shadow: none;
			color: #000;
			background: none;
			font-weight: 600;
			width: 100%;
			font-size: 24px;
			line-height: 44px;
			text-align: center;
		}
		.list-item {
			border: 0;
			border-radius: 0px;
			padding: 0;
			margin: 0 auto 15px;
			background: none;
			width: 100%;
			position: relative;
			height: auto;
			/deep/ .el-form-item__content {
				display: block;
			}
			.lable {
				padding: 0 10px 0 0;
				color: #000000;
				left: -130px;
				width: 130px;
				font-size: 18px;
				line-height: 62px;
				position: absolute !important;
				text-align: right;
			}
			.el-input {
				width: 100%;
			}
			.el-input /deep/ .el-input__inner {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-input /deep/ .el-input__inner:focus {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-input-number {
				width: 100%;
			}
			.el-input-number /deep/ .el-input__inner {
				text-align: center;
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-input-number /deep/ .el-input__inner:focus {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-input-number /deep/ .el-input-number__decrease {
				display: none;
			}
			.el-input-number /deep/ .el-input-number__increase {
				display: none;
			}
			.el-select {
				width: 100%;
			}
			.el-select /deep/ .el-input__inner {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-select /deep/ .el-input__inner:focus {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-date-editor {
				width: 100%;
			}
			.el-date-editor /deep/ .el-input__inner {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 30px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-date-editor /deep/ .el-input__inner:focus {
				border:  1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 30px;
				color: #333;
				background: #FFFFFF;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			.el-date-editor.el-input {
				width: 100%;
			}
			/deep/ .el-upload--picture-card {
				background: transparent;
				border: 0;
				border-radius: 0;
				width: auto;
				height: auto;
				line-height: initial;
				vertical-align: middle;
			}
			/deep/ .upload .upload-img {
				border: 1px solid #DADFE6;
				cursor: pointer;
				border-radius: 4px;
				margin: 10px 0 0;
				color: #000;
				background: #FFFFFF;
				width: 90px;
				font-size: 18px;
				line-height: 60px;
				text-align: center;
				height: 60px;
			}
			/deep/ .el-upload-list .el-upload-list__item {
				border: 1px solid #DADFE6;
				cursor: pointer;
				border-radius: 4px;
				margin: 10px 0 0;
				color: #000;
				background: #FFFFFF;
				width: 90px;
				font-size: 18px;
				line-height: 60px;
				text-align: center;
				height: 60px;
			}
			/deep/ .el-upload .el-icon-plus {
				border: 1px solid #DADFE6;
				cursor: pointer;
				border-radius: 4px;
				margin: 10px 0 0;
				color: #000;
				background: #FFFFFF;
				width: 90px;
				font-size: 18px;
				line-height: 60px;
				text-align: center;
				height: 60px;
			}
			/deep/ .el-upload__tip {
				color: #212D3F;
				font-size: 18px;
			}
			/deep/ .el-input__inner::placeholder {
				color: #666;
				font-size: 18px;
			}
			.required {
				position: relative;
			}
			.required::after{
				color: red;
				left: 120px;
				position: absolute;
				content: "*";
			}
			.editor {
				border: 1px solid #DADFE6;
				border-radius: 4px;
				background: #fff;
				width: 100%;
				height: auto;
			}
			.editor>.avatar-uploader {
				line-height: 0;
				height: 0;
			}
		}
		.list-item.email {
			input {
				border: 1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				flex: 1;
				background: #fff;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			input:focus {
				border: 1px solid #DADFE6;
				border-radius: 4px;
				padding: 0 10px;
				color: #333;
				flex: 1;
				background: #fff;
				width: 100%;
				font-size: 18px;
				height: 52px;
			}
			input::placeholder {
				color: #666;
				font-size: 18px;
			}
			button {
				border: 0;
				cursor: pointer;
				padding: 0 10px;
				margin: 0 0 0 20px;
				color: #fff;
				font-size: 16px;
				border-color: #d1d1d1;
				border-radius: 30px;
				box-shadow: none;
				outline: none;
				background: #0CB906;
				width: 130px;
				border-width: 0 0 0px;
				border-style: solid;
				height: 52px;
			}
			button:hover {
				color: #4c7bf5;
				border-color: #4c7bf5;
			}
		}
		.register-btn {
			display: flex;
			width: 100%;
			justify-content: center;
			align-items: center;
			flex-wrap: wrap;
		}
		.register-btn1 {
			padding: 0;
			margin: 0 20px 0;
			width: 176px;
		}
		.register-btn2 {
			z-index: 1;
			width: 176px;
			text-align: right;
		}
		.r-btn {
			border: 0;
			cursor: pointer;
			border-radius: 24px;
			padding: 0 24px;
			margin: 10px 0;
			outline: none;
			color: #fff;
			background: #0CB906;
			font-weight: bold;
			width: 100%;
			font-size: 18px;
			height: 47px;
		}
		.r-btn:hover {
			opacity: 0.5;
		}
		.r-login {
			cursor: pointer;
			color: #000000;
			font-weight: bold;
			display: flex;
			font-size: 18px;
			line-height: 2;
			border-radius: 60px;
			background: #f0f0f0;
			width: 100%;
			justify-content: center;
			align-items: center;
			text-align: center;
			height: 47px;
		}
		.r-login:hover {
			opacity: 0.8;
		}
	}
}
	
	::-webkit-scrollbar {
	  display: none;
	}
</style>
