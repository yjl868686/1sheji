<template>
	<div :style='{"padding":"0 20px 20px","margin":"0px 0px 0 0","borderRadius":"0","background":"none"}'>
		<el-form
			:style='{"border":"0px solid #ddd","padding":"30px","boxShadow":"none","borderRadius":"10px","flexWrap":"wrap","background":"#ffffff","display":"flex"}'
			class="add-update-preview"
			ref="ruleForm"
			:model="ruleForm"
			label-width="150px"
		>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='yonghu'"  label="账号" prop="zhanghao">
					<el-input v-model="ruleForm.zhanghao" :readonly="ro.zhanghao" placeholder="账号" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='yonghu'" label="头像" prop="touxiang">
					<file-upload
						tip="点击上传头像"
						action="file/upload"
						:limit="1"
						:multiple="false"
						:fileUrls="ruleForm.touxiang?ruleForm.touxiang:''"
						@change="yonghutouxiangUploadChange"
					></file-upload>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='yonghu'"  label="姓名" prop="xingming">
					<el-input v-model="ruleForm.xingming" :readonly="ro.xingming" placeholder="姓名" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='yonghu'"  label="性别" prop="xingbie">
					<el-select filterable v-model="ruleForm.xingbie" :disabled="ro.xingbie" placeholder="请选择性别">
						<el-option
							v-for="(item,index) in yonghuxingbieOptions"
							v-bind:key="index"
							:label="item"
							:value="item">
						</el-option>
					</el-select>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='yonghu'"  label="手机" prop="shouji">
					<el-input v-model="ruleForm.shouji" :readonly="ro.shouji" placeholder="手机" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='yonghu'"  label="年龄" prop="nianling">
					<el-input v-model="ruleForm.nianling" :readonly="ro.nianling" placeholder="年龄" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='shangjia'"  label="商家账号" prop="shangjiazhanghao">
					<el-input v-model="ruleForm.shangjiazhanghao" :readonly="ro.shangjiazhanghao" placeholder="商家账号" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='shangjia'"  label="商家名称" prop="shangjiamingcheng">
					<el-input v-model="ruleForm.shangjiamingcheng" :readonly="ro.shangjiamingcheng" placeholder="商家名称" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='shangjia'"  label="负责人" prop="fuzeren">
					<el-input v-model="ruleForm.fuzeren" :readonly="ro.fuzeren" placeholder="负责人" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='shangjia'" label="资质材料" prop="zizhicailiao">
					<file-upload
						tip="点击上传资质材料"
						action="file/upload"
						:limit="1"
						:type="3"
						:multiple="false"
						:fileUrls="ruleForm.zizhicailiao?ruleForm.zizhicailiao:''"
						@change="shangjiazizhicailiaoUploadChange"
					></file-upload>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='shangjia'" label="头像" prop="touxiang">
					<file-upload
						tip="点击上传头像"
						action="file/upload"
						:limit="1"
						:multiple="false"
						:fileUrls="ruleForm.touxiang?ruleForm.touxiang:''"
						@change="shangjiatouxiangUploadChange"
					></file-upload>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}'   v-if="flag=='shangjia'"  label="商家电话" prop="shangjiadianhua">
					<el-input v-model="ruleForm.shangjiadianhua" :readonly="ro.shangjiadianhua" placeholder="商家电话" clearable></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='users'" label="用户名" prop="username">
					<el-input v-model="ruleForm.username" placeholder="用户名"></el-input>
				</el-form-item>
				<el-form-item :style='{"width":"calc(50% - 40px)","margin":"0 0px 20px 0","display":"flex"}' v-if="flag=='users'" label="头像" prop="image">
					<file-upload
						tip="点击上传头像"
						action="file/upload"
						:limit="1"
						:multiple="false"
						:fileUrls="ruleForm.image?ruleForm.image:''"
						@change="usersimageUploadChange"
					></file-upload>
				</el-form-item>
				<el-form-item :style='{"width":"1005px","padding":"0","flexWrap":"wrap","justifyContent":"center","display":"flex"}'>
					<el-button class="btn3" type="primary" @click="onUpdateHandler">
						<span class="icon iconfont icon-queren15"></span>
						提交
					</el-button>
				</el-form-item>
		</el-form>
	</div>
</template>
<script>
// 校验引入
	import { 
		isIntNumer,
		isMobile,
	} from "@/utils/validate";

	export default {
		data() {
			return {
				ruleForm: {},
				ro: {},
				flag: '',
				usersFlag: false,
				yonghuxingbieOptions: [],
			};
		},
		mounted() {
			var table = this.$storage.get("sessionTable");
			this.flag = table;
			this.$http({
				url: `${this.$storage.get("sessionTable")}/session`,
				method: "get"
			}).then(({ data }) => {
				if (data && data.code === 0) {
					if(table == 'yonghu') {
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
					if(table == 'shangjia') {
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

					this.ruleForm = data.data;
				} else {
					this.$message.error(data.msg);
				}
			});
			this.yonghuxingbieOptions = "男,女".split(',')
		},
		methods: {
			yonghutouxiangUploadChange(fileUrls) {
				this.ruleForm.touxiang = fileUrls;
			},
			shangjiazizhicailiaoUploadChange(fileUrls) {
				this.ruleForm.zizhicailiao = fileUrls;
			},
			shangjiatouxiangUploadChange(fileUrls) {
				this.ruleForm.touxiang = fileUrls;
			},
			usersimageUploadChange(fileUrls) {
				this.ruleForm.image = fileUrls;
			},
			onUpdateHandler() {
				if((!this.ruleForm.zhanghao)&& 'yonghu'==this.flag){
					this.$message.error('账号不能为空');
					return
				}
				if((!this.ruleForm.mima)&& 'yonghu'==this.flag){
					this.$message.error('密码不能为空');
					return
				}
				if(this.ruleForm.touxiang!=null) {
					this.ruleForm.touxiang = this.ruleForm.touxiang.replace(new RegExp(this.$base.url,"g"),"");
				}
				if((!this.ruleForm.xingming)&& 'yonghu'==this.flag){
					this.$message.error('姓名不能为空');
					return
				}
				if((!this.ruleForm.shouji)&& 'yonghu'==this.flag){
					this.$message.error('手机不能为空');
					return
				}
				if('yonghu' ==this.flag && this.ruleForm.shouji&&(!isMobile(this.ruleForm.shouji))){
					this.$message.error(`手机应输入手机格式`);
					return
				}
				if('yonghu' ==this.flag && this.ruleForm.nianling&&(!isIntNumer(this.ruleForm.nianling))){
					this.$message.error(`年龄应输入整数`);
					return
				}
				if((!this.ruleForm.shangjiazhanghao)&& 'shangjia'==this.flag){
					this.$message.error('商家账号不能为空');
					return
				}
				if((!this.ruleForm.mima)&& 'shangjia'==this.flag){
					this.$message.error('密码不能为空');
					return
				}
				if((!this.ruleForm.shangjiamingcheng)&& 'shangjia'==this.flag){
					this.$message.error('商家名称不能为空');
					return
				}
				if((!this.ruleForm.zizhicailiao)&& 'shangjia'==this.flag){
					this.$message.error('资质材料不能为空');
					return
				}
				if(this.ruleForm.zizhicailiao!=null) {
					this.ruleForm.zizhicailiao = this.ruleForm.zizhicailiao.replace(new RegExp(this.$base.url,"g"),"");
				}
				if((!this.ruleForm.touxiang)&& 'shangjia'==this.flag){
					this.$message.error('头像不能为空');
					return
				}
				if(this.ruleForm.touxiang!=null) {
					this.ruleForm.touxiang = this.ruleForm.touxiang.replace(new RegExp(this.$base.url,"g"),"");
				}
				if('shangjia' ==this.flag && this.ruleForm.shangjiadianhua&&(!isMobile(this.ruleForm.shangjiadianhua))){
					this.$message.error(`商家电话应输入手机格式`);
					return
				}
				if('users'==this.flag && this.ruleForm.username.trim().length<1) {
					this.$message.error(`用户名不能为空`);
					return	
				}
				if(this.flag=='users'){
					this.ruleForm.image = this.ruleForm.image.replace(new RegExp(this.$base.url,"g"),"")
				}
				this.$http({
					url: `${this.$storage.get("sessionTable")}/update`,
					method: "post",
					data: this.ruleForm
				}).then(({ data }) => {
					if (data && data.code === 0) {
						if(this.flag=='users'){
							this.$storage.set('headportrait',this.ruleForm.image)
						}else {
							if(this.flag == 'yonghu') {
								this.$storage.set('headportrait',this.ruleForm.touxiang)
							}
							if(this.flag == 'shangjia') {
								this.$storage.set('headportrait',this.ruleForm.touxiang)
							}
						}
						this.$message({
							message: "修改信息成功",
							type: "success",
							duration: 1500,
							onClose: () => {
								window.location.reload();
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
	.el-date-editor.el-input {
		width: auto;
	}
	
	.add-update-preview .el-form-item /deep/ .el-form-item__label {
				padding: 0 10px;
				color: #333333;
				white-space: nowrap;
				font-weight: 500;
				width: 150px;
				font-size: 16px;
				line-height: 64px;
				text-align: left;
				height: 64px;
			}
	
	.add-update-preview .el-form-item /deep/ .el-form-item__content {
		margin-left: auto !important;
		margin: auto !important;
		flex: 1;
		display: flex;
		width: 100%;
		justify-content: flex-start;
		align-items: flex-start;
		flex-wrap: wrap;
	}
	
	.add-update-preview .el-input /deep/ .el-input__inner {
				border-radius: 4px;
				padding: 0 0 0 30px;
				box-shadow: inset 0px 3px 6px 1px rgba(0,0,0,0.16);
				outline: none;
				color: #333;
				background: #fafafa;
				width: 100%;
				font-size: 16px;
				border-color: #DADFE6;
				border-width: 1px;
				border-style: solid;
				height: 64px;
			}
	
	.add-update-preview .el-select /deep/ .el-input__inner {
				border-radius: 4px;
				padding: 0 0 0 30px;
				box-shadow: inset 0px 3px 6px 1px rgba(0,0,0,0.16);
				outline: none;
				color: #333;
				background: #fafafa;
				width: 100%;
				font-size: 16px;
				border-color: #DADFE6;
				border-width: 1px;
				border-style: solid;
				height: 64px;
			}
	
	.add-update-preview .el-date-editor /deep/ .el-input__inner {
				border-radius: 4px;
				padding: 0 0 0 30px;
				box-shadow: inset 0px 3px 6px 1px rgba(0,0,0,0.16);
				outline: none;
				color: #333;
				background: #fafafa;
				width: 100%;
				font-size: 16px;
				border-color: #DADFE6;
				border-width: 1px;
				border-style: solid;
				height: 64px;
			}
	
	.add-update-preview /deep/ .el-upload--picture-card {
		background: transparent;
		border: 0;
		border-radius: 0;
		width: auto;
		height: auto;
		line-height: initial;
		vertical-align: middle;
	}
	
	.add-update-preview /deep/ .el-upload-list .el-upload-list__item {
				border: 1px solid #e8e9eb;
				cursor: pointer;
				border-radius: 4px;
				color: #999;
				background: #fafafa;
				font-weight: 600;
				width: 80px;
				font-size: 30px;
				line-height: 80px;
				text-align: center;
				height: 80px;
			}
	
	.add-update-preview /deep/ .el-upload .el-icon-plus {
				border: 1px solid #e8e9eb;
				cursor: pointer;
				border-radius: 4px;
				color: #999;
				background: #fafafa;
				font-weight: 600;
				width: 80px;
				font-size: 30px;
				line-height: 80px;
				text-align: center;
				height: 80px;
			}
	
	.add-update-preview .el-textarea /deep/ .el-textarea__inner {
				border-radius: 4px;
				padding: 12px 12px 12px 20px;
				box-shadow: inset 0px 3px 6px 1px rgba(0,0,0,0.16);
				outline: none;
				color: #666;
				background: #fafafa;
				width: 100%;
				font-size: 16px;
				border-color: #e8e9eb;
				border-width: 1px;
				border-style: solid;
				height: auto;
			}
	
	.add-update-preview .btn3 {
				cursor: pointer;
				padding: 0 24px;
				margin: 4px;
				color: #FFFFFF;
				font-weight: bold;
				font-size: 16px;
				border-radius: 24px;
				outline: none;
				background: #0CB906;
				width: 176px;
				border-width: 0;
				min-width: 154px;
				height: 47px;
				.iconfont {
						margin: 0 2px;
						color: #fff;
						display: none;
						font-size: 16px;
						height: 40px;
					}
	}
	
	.add-update-preview .btn3:hover {
				opacity: 0.8;
			}
	.editor>.avatar-uploader {
		line-height: 0;
		height: 0;
	}
</style>
