-- MySQL dump 10.13  Distrib 5.7.31, for Linux (x86_64)
--
-- Host: localhost    Database: lvyouminsu
-- ------------------------------------------------------
-- Server version	5.7.31

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `lvyouminsu`
--

/*!40000 DROP DATABASE IF EXISTS `lvyouminsu`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `lvyouminsu` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `lvyouminsu`;

--
-- Table structure for table `chatmessage`
--

DROP TABLE IF EXISTS `chatmessage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `chatmessage` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `uid` bigint(20) NOT NULL COMMENT '用户ID',
  `fid` bigint(20) NOT NULL COMMENT '好友用户ID',
  `content` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '内容',
  `format` int(11) DEFAULT NULL COMMENT '格式(1:文字，2:图片)',
  `isread` int(11) DEFAULT '0' COMMENT '消息已读(0:未读，1:已读)',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='消息表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chatmessage`
--

LOCK TABLES `chatmessage` WRITE;
/*!40000 ALTER TABLE `chatmessage` DISABLE KEYS */;
/*!40000 ALTER TABLE `chatmessage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `config`
--

DROP TABLE IF EXISTS `config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `config` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `name` varchar(100) NOT NULL COMMENT '配置参数名称',
  `value` varchar(200) DEFAULT NULL COMMENT '配置参数值',
  `url` varchar(500) DEFAULT NULL COMMENT 'url',
  `type` int(11) DEFAULT NULL COMMENT '参数类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8 COMMENT='配置文件';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `config`
--

LOCK TABLES `config` WRITE;
/*!40000 ALTER TABLE `config` DISABLE KEYS */;
INSERT INTO `config` VALUES (1,'picture1','upload/picture1.jpg',NULL,1),(2,'picture2','upload/picture2.jpg',NULL,1),(3,'picture3','upload/picture3.jpg',NULL,1),(11,'baidu','{\"appId\":\"49214550\",\"apiKey\":\"7Otjpv2kn0ljQk45qXOXh5MO\",\"secretKey\":\"BMfbXRbTIVaB4C3SbRTtGqDv1wHDvyXS\"}',NULL,2),(21,'bLoginBackgroundImg','',NULL,3),(22,'bRegisterBackgroundImg','',NULL,3),(23,'bIndexBackgroundImg','',NULL,3),(24,'bTopLogo','',NULL,3),(25,'bHomeLogo','',NULL,3),(29,'appLoginBackgroundImg','',NULL,3),(30,'appRegisterBackgroudImg','',NULL,3),(31,'appLoginLogo','',NULL,3),(32,'appRegLogo','',NULL,3);
/*!40000 ALTER TABLE `config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fangjianleixing`
--

DROP TABLE IF EXISTS `fangjianleixing`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `fangjianleixing` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '房间类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='房间类型';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fangjianleixing`
--

LOCK TABLES `fangjianleixing` WRITE;
/*!40000 ALTER TABLE `fangjianleixing` DISABLE KEYS */;
INSERT INTO `fangjianleixing` VALUES (1,'2026-02-28 16:04:56','家庭房'),(2,'2026-02-28 16:04:56','圆床房'),(3,'2026-02-28 16:04:56','大床房'),(4,'2026-02-28 16:04:56','和室房'),(5,'2026-02-28 16:04:56','帐篷房'),(6,'2026-02-28 16:04:56','套房'),(7,'2026-02-28 16:04:56','双床房'),(8,'2026-02-28 16:04:56','家庭房');
/*!40000 ALTER TABLE `fangjianleixing` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `friend`
--

DROP TABLE IF EXISTS `friend`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `friend` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `uid` bigint(20) NOT NULL COMMENT '用户ID',
  `fid` bigint(20) NOT NULL COMMENT '好友用户ID',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '名称',
  `picture` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '图片',
  `role` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '角色',
  `tablename` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '表名',
  `alias` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '别名',
  `type` int(11) DEFAULT '0' COMMENT '类型(0:好友申请，1:好友，2:消息)',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='好友表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `friend`
--

LOCK TABLES `friend` WRITE;
/*!40000 ALTER TABLE `friend` DISABLE KEYS */;
/*!40000 ALTER TABLE `friend` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `minsuruzhu`
--

DROP TABLE IF EXISTS `minsuruzhu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `minsuruzhu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间类型',
  `jiage` double DEFAULT NULL COMMENT '价格/天',
  `fangjianzhuangtai` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '订单状态',
  `ruzhushijian` date NOT NULL COMMENT '入住时间',
  `ruzhutianshu` int(11) NOT NULL COMMENT '入住天数',
  `dingdanjine` double DEFAULT NULL COMMENT '订单金额',
  `zhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账号',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `shouji` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='民宿入住';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `minsuruzhu`
--

LOCK TABLES `minsuruzhu` WRITE;
/*!40000 ALTER TABLE `minsuruzhu` DISABLE KEYS */;
INSERT INTO `minsuruzhu` VALUES (1,'2026-02-28 16:04:56','民宿编号1','茶园物语','upload/minsuruzhu_tupian1.jpg,upload/minsuruzhu_tupian2.jpg,upload/minsuruzhu_tupian3.jpg','106','华悦诚','家庭房',588,'已退房','2026-03-01',10,49,'001','杨洁','13478901234'),(2,'2026-02-28 16:04:56','民宿编号2','沙漠星空','upload/minsuruzhu_tupian2.jpg,upload/minsuruzhu_tupian3.jpg,upload/minsuruzhu_tupian4.jpg','103','顺康达','圆床房',728,'已退房','2026-03-01',11,78,'004','林小雨','13512345678'),(3,'2026-02-28 16:04:56','民宿编号3','森林木屋','upload/minsuruzhu_tupian3.jpg,upload/minsuruzhu_tupian4.jpg,upload/minsuruzhu_tupian5.jpg','108','乐安居','大床房',628,'已退房','2026-03-01',14,93,'006','孙伟','13523456789'),(4,'2026-02-28 16:04:56','民宿编号4','温泉雅居','upload/minsuruzhu_tupian4.jpg,upload/minsuruzhu_tupian5.jpg,upload/minsuruzhu_tupian6.jpg','102','新启航','和室房',868,'已退房','2026-03-01',12,95,'008','徐婷','13434567890'),(5,'2026-02-28 16:04:56','民宿编号5','星空营地','upload/minsuruzhu_tupian5.jpg,upload/minsuruzhu_tupian6.jpg,upload/minsuruzhu_tupian7.jpg','101','和美居','帐篷房',628,'已退房','2026-03-01',3,92,'002','董珊','13590123456'),(6,'2026-02-28 16:04:56','民宿编号6','梯田云阶','upload/minsuruzhu_tupian6.jpg,upload/minsuruzhu_tupian7.jpg,upload/minsuruzhu_tupian8.jpg','107','鑫瑞祥','套房',888,'已退房','2026-03-01',2,72,'007','陈浩','13412345678'),(7,'2026-02-28 16:04:56','民宿编号7','溪谷人家','upload/minsuruzhu_tupian7.jpg,upload/minsuruzhu_tupian8.jpg,upload/minsuruzhu_tupian1.jpg','104','聚福源','双床房',568,'已退房','2026-03-01',20,68,'005','张嘉怡','13490123456'),(8,'2026-02-28 16:04:56','民宿编号8','渔村故事','upload/minsuruzhu_tupian8.jpg,upload/minsuruzhu_tupian1.jpg,upload/minsuruzhu_tupian2.jpg','105','优尚汇','家庭房',588,'已退房','2026-03-01',28,48,'003','赵子轩','13423456789');
/*!40000 ALTER TABLE `minsuruzhu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `minsutuifang`
--

DROP TABLE IF EXISTS `minsutuifang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `minsutuifang` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间类型',
  `jiage` double DEFAULT NULL COMMENT '价格/天',
  `tuifangshijian` date NOT NULL COMMENT '退房时间',
  `ruzhutianshu` int(11) NOT NULL COMMENT '入住天数',
  `zhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账号',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `shouji` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='民宿退房';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `minsutuifang`
--

LOCK TABLES `minsutuifang` WRITE;
/*!40000 ALTER TABLE `minsutuifang` DISABLE KEYS */;
INSERT INTO `minsutuifang` VALUES (1,'2026-02-28 16:04:56','民宿编号1','茶园物语','upload/minsutuifang_tupian1.jpg,upload/minsutuifang_tupian2.jpg,upload/minsutuifang_tupian3.jpg','106','华悦诚','家庭房',588,'2026-03-01',10,'001','杨洁','13478901234'),(2,'2026-02-28 16:04:56','民宿编号2','沙漠星空','upload/minsutuifang_tupian2.jpg,upload/minsutuifang_tupian3.jpg,upload/minsutuifang_tupian4.jpg','103','顺康达','圆床房',728,'2026-03-01',11,'004','林小雨','13512345678'),(3,'2026-02-28 16:04:56','民宿编号3','森林木屋','upload/minsutuifang_tupian3.jpg,upload/minsutuifang_tupian4.jpg,upload/minsutuifang_tupian5.jpg','108','乐安居','大床房',628,'2026-03-01',14,'006','孙伟','13523456789'),(4,'2026-02-28 16:04:56','民宿编号4','温泉雅居','upload/minsutuifang_tupian4.jpg,upload/minsutuifang_tupian5.jpg,upload/minsutuifang_tupian6.jpg','102','新启航','和室房',868,'2026-03-01',12,'008','徐婷','13434567890'),(5,'2026-02-28 16:04:56','民宿编号5','星空营地','upload/minsutuifang_tupian5.jpg,upload/minsutuifang_tupian6.jpg,upload/minsutuifang_tupian7.jpg','101','和美居','帐篷房',628,'2026-03-01',3,'002','董珊','13590123456'),(6,'2026-02-28 16:04:56','民宿编号6','梯田云阶','upload/minsutuifang_tupian6.jpg,upload/minsutuifang_tupian7.jpg,upload/minsutuifang_tupian8.jpg','107','鑫瑞祥','套房',888,'2026-03-01',2,'007','陈浩','13412345678'),(7,'2026-02-28 16:04:56','民宿编号7','溪谷人家','upload/minsutuifang_tupian7.jpg,upload/minsutuifang_tupian8.jpg,upload/minsutuifang_tupian1.jpg','104','聚福源','双床房',568,'2026-03-01',20,'005','张嘉怡','13490123456'),(8,'2026-02-28 16:04:56','民宿编号8','渔村故事','upload/minsutuifang_tupian8.jpg,upload/minsutuifang_tupian1.jpg,upload/minsutuifang_tupian2.jpg','105','优尚汇','家庭房',588,'2026-03-01',28,'003','赵子轩','13423456789');
/*!40000 ALTER TABLE `minsutuifang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `minsuxinxi`
--

DROP TABLE IF EXISTS `minsuxinxi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `minsuxinxi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '民宿名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `fangjianleixing` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '房间类型',
  `minsuweizhi` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '民宿位置',
  `fangjianzhuangtai` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间状态',
  `jiage` double NOT NULL COMMENT '价格/天',
  `fangjiansheshi` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间设施',
  `fangjianjianjie` longtext COLLATE utf8mb4_unicode_ci COMMENT '房间简介',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `reduciblenum` date DEFAULT NULL COMMENT '可约日期',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '审核回复',
  `clicktime` datetime DEFAULT NULL COMMENT '最近点击时间',
  `clicknum` int(11) DEFAULT '0' COMMENT '点击次数',
  `storeupnum` int(11) DEFAULT '0' COMMENT '收藏数',
  PRIMARY KEY (`id`),
  UNIQUE KEY `minsubianhao` (`minsubianhao`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='民宿信息';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `minsuxinxi`
--

LOCK TABLES `minsuxinxi` WRITE;
/*!40000 ALTER TABLE `minsuxinxi` DISABLE KEYS */;
INSERT INTO `minsuxinxi` VALUES (1,'2026-02-28 16:04:56','1111111111','茶园物语','upload/minsuxinxi_茶园物语1.jpg,upload/minsuxinxi_茶园物语2.jpg,upload/minsuxinxi_茶园物语3.jpg','家庭房','茶山山腰','已预订',588,'空调功夫茶具观景露台茶园直供茶叶','三室一厅布局儿童游乐区配备绘本适合亲子度假','106','华悦诚','2026-03-01','是','','2026-03-01 00:04:56',1,1),(2,'2026-02-28 16:04:56','2222222222','沙漠星空','upload/minsuxinxi_沙漠星空1.jpg,upload/minsuxinxi_沙漠星空2.jpg,upload/minsuxinxi_沙漠星空3.jpg','圆床房','沙漠边缘','已预订',728,'空调天文望远镜独立庭院太阳能供电','全玻璃穹顶设计夜晚躺在床上可见银河提供沙漠徒步装备','103','顺康达','2026-03-01','是','','2026-03-01 00:04:56',2,2),(3,'2026-02-28 16:04:56','3333333333','森林木屋','upload/minsuxinxi_森林木屋1.jpg,upload/minsuxinxi_森林木屋2.jpg,upload/minsuxinxi_森林木屋3.jpg','大床房','原始森林内','已预订',628,'地暖壁炉实木浴缸望远镜','悬浮于地面1.5米木质栈道连接公共区域窗外常有小鹿经过','108','乐安居','2026-03-01','是','','2026-03-01 00:04:56',3,3),(4,'2026-02-28 16:04:56','4444444444','温泉雅居','upload/minsuxinxi_温泉雅居1.jpg,upload/minsuxinxi_温泉雅居2.jpg,upload/minsuxinxi_温泉雅居3.jpg','和室房','温泉区','已预订',868,'空调私汤温泉石板浴温泉蛋制作工具','12㎡室内温泉池24小时恒温榻榻米床铺配樟子门','102','新启航','2026-03-01','是','','2026-03-01 00:04:56',4,4),(5,'2026-02-28 16:04:56','5555555555','星空营地','upload/minsuxinxi_星空营地1.jpg,upload/minsuxinxi_星空营地2.jpg,upload/minsuxinxi_星空营地3.jpg','帐篷房','山顶平台','已预订',628,'太阳能供电星空帐篷户外桌椅烧烤架','高强度防雨帐篷配备舒适床垫公共区域有天文望远镜','101','和美居','2026-03-01','是','','2026-03-01 00:04:56',5,5),(6,'2026-02-28 16:04:56','6666666666','梯田云阶','upload/minsuxinxi_梯田云阶1.jpg,upload/minsuxinxi_梯田云阶2.jpg,upload/minsuxinxi_梯田云阶3.jpg','套房','梯田高处','已预订',888,'空调无边泳池按摩椅有机早餐','带独立厨房泳池直面千层梯田提供农耕体验活动','107','鑫瑞祥','2026-03-01','是','','2026-03-01 00:04:56',6,6),(7,'2026-02-28 16:04:56','7777777777','溪谷人家','upload/minsuxinxi_溪谷人家1.jpg,upload/minsuxinxi_溪谷人家2.jpg,upload/minsuxinxi_溪谷人家3.jpg','双床房','山谷溪边','已预订',568,'空调投影仪迷你冰箱实木家具','隐居山林间泡池引入天然山泉水晨雾弥漫如仙境','104','聚福源','2026-03-01','是','','2026-03-01 00:04:56',7,7),(8,'2026-02-28 16:04:56','8888888888','渔村故事','upload/minsuxinxi_渔村故事1.jpg,upload/minsuxinxi_渔村故事2.jpg,upload/minsuxinxi_渔村故事3.jpg','家庭房','渔港旁','已预订',588,'空调渔船模型海鲜加工设备渔网装饰','两室一厅厨房配备海鲜烹饪工具步行5分钟到渔港码头','105','优尚汇','2026-03-01','是','','2026-03-01 00:04:56',8,8);
/*!40000 ALTER TABLE `minsuxinxi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `minsuyuding`
--

DROP TABLE IF EXISTS `minsuyuding`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `minsuyuding` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间类型',
  `jiage` double DEFAULT NULL COMMENT '价格/天',
  `ruzhutianshu` int(11) NOT NULL COMMENT '入住天数',
  `dingdanjine` double DEFAULT NULL COMMENT '订单金额',
  `dingdanzhuangtai` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '订单状态',
  `yuyueshijian` datetime DEFAULT NULL COMMENT '预约时间',
  `zhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账号',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `shouji` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机',
  `startdate` date DEFAULT NULL COMMENT '入住间时',
  `enddate` date DEFAULT NULL COMMENT '结束时间',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '审核回复',
  `ispay` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '未支付' COMMENT '是否支付',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='民宿预订';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `minsuyuding`
--

LOCK TABLES `minsuyuding` WRITE;
/*!40000 ALTER TABLE `minsuyuding` DISABLE KEYS */;
INSERT INTO `minsuyuding` VALUES (1,'2026-02-28 16:04:56','民宿编号1','茶园物语','upload/minsuyuding_tupian1.jpg,upload/minsuyuding_tupian2.jpg,upload/minsuyuding_tupian3.jpg','106','华悦诚','家庭房',588,10,49,'已入住','2026-03-01 00:04:56','001','杨洁','13478901234','2026-03-01','2026-03-01','是','','已支付'),(2,'2026-02-28 16:04:56','民宿编号2','沙漠星空','upload/minsuyuding_tupian2.jpg,upload/minsuyuding_tupian3.jpg,upload/minsuyuding_tupian4.jpg','103','顺康达','圆床房',728,11,78,'已入住','2026-03-01 00:04:56','004','林小雨','13512345678','2026-03-01','2026-03-01','是','','已支付'),(3,'2026-02-28 16:04:56','民宿编号3','森林木屋','upload/minsuyuding_tupian3.jpg,upload/minsuyuding_tupian4.jpg,upload/minsuyuding_tupian5.jpg','108','乐安居','大床房',628,14,93,'已入住','2026-03-01 00:04:56','006','孙伟','13523456789','2026-03-01','2026-03-01','是','','已支付'),(4,'2026-02-28 16:04:56','民宿编号4','温泉雅居','upload/minsuyuding_tupian4.jpg,upload/minsuyuding_tupian5.jpg,upload/minsuyuding_tupian6.jpg','102','新启航','和室房',868,12,95,'已入住','2026-03-01 00:04:56','008','徐婷','13434567890','2026-03-01','2026-03-01','是','','已支付'),(5,'2026-02-28 16:04:56','民宿编号5','星空营地','upload/minsuyuding_tupian5.jpg,upload/minsuyuding_tupian6.jpg,upload/minsuyuding_tupian7.jpg','101','和美居','帐篷房',628,3,92,'已入住','2026-03-01 00:04:56','002','董珊','13590123456','2026-03-01','2026-03-01','是','','已支付'),(6,'2026-02-28 16:04:56','民宿编号6','梯田云阶','upload/minsuyuding_tupian6.jpg,upload/minsuyuding_tupian7.jpg,upload/minsuyuding_tupian8.jpg','107','鑫瑞祥','套房',888,2,72,'已入住','2026-03-01 00:04:56','007','陈浩','13412345678','2026-03-01','2026-03-01','是','','已支付'),(7,'2026-02-28 16:04:56','民宿编号7','溪谷人家','upload/minsuyuding_tupian7.jpg,upload/minsuyuding_tupian8.jpg,upload/minsuyuding_tupian1.jpg','104','聚福源','双床房',568,20,68,'已入住','2026-03-01 00:04:56','005','张嘉怡','13490123456','2026-03-01','2026-03-01','是','','已支付'),(8,'2026-02-28 16:04:56','民宿编号8','渔村故事','upload/minsuyuding_tupian8.jpg,upload/minsuyuding_tupian1.jpg,upload/minsuyuding_tupian2.jpg','105','优尚汇','家庭房',588,28,48,'已入住','2026-03-01 00:04:56','003','赵子轩','13423456789','2026-03-01','2026-03-01','是','','已支付');
/*!40000 ALTER TABLE `minsuyuding` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `news`
--

DROP TABLE IF EXISTS `news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `news` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '标题',
  `introduction` longtext COLLATE utf8mb4_unicode_ci COMMENT '简介',
  `picture` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '图片',
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '内容',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '发布人',
  `headportrait` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `typename` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类名称',
  `storeupnum` int(11) DEFAULT '0' COMMENT '收藏数',
  PRIMARY KEY (`id`),
  KEY `typename` (`typename`),
  CONSTRAINT `news_ibfk_1` FOREIGN KEY (`typename`) REFERENCES `newstype` (`typename`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公告资讯';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `news`
--

LOCK TABLES `news` WRITE;
/*!40000 ALTER TABLE `news` DISABLE KEYS */;
INSERT INTO `news` VALUES (1,'2026-02-28 16:04:56','宝藏博物馆探宝','公众号免费预约','upload/news_picture1.jpg','定州博物馆国家一级博物馆馆藏五万余件文物','发布人1','upload/news_headportrait1.jpg','景点',1),(2,'2026-02-28 16:04:56','公交出行便捷达','查看末班车时间','upload/news_picture2.jpg','1路公交城内十字街站步行225米','发布人2','upload/news_headportrait2.jpg','交通',2),(3,'2026-02-28 16:04:56','传统缸炉烧饼','趁热食用风味足','upload/news_picture3.jpg','宋街缸炉烧饼缸壁烘烤香酥可口圆鼓形','发布人3','upload/news_headportrait3.jpg','美食',3),(4,'2026-02-28 16:04:56','百年熏肉解馋','可真空打包带走','upload/news_picture4.jpg','崇文街新宗熏肉陈年老汤熏制香而不腻','发布人4','upload/news_headportrait4.jpg','美食',4),(5,'2026-02-28 16:04:56','自驾停车无忧','旺季提前占位','upload/news_picture5.jpg','众春园停车场免费停放车位充足','发布人5','upload/news_headportrait5.jpg','交通',5),(6,'2026-02-28 16:04:56','亲手制定瓷','提前预约体验时段','upload/news_picture6.jpg','崇文街定瓷工坊非遗制瓷体验800度烧制','发布人6','upload/news_headportrait6.jpg','配套',6),(7,'2026-02-28 16:04:56','千年文庙祈福','注意开放时间','upload/news_picture7.jpg','定州文庙唐代始建河北完整文庙建筑群','发布人7','upload/news_headportrait7.jpg','景点',7),(8,'2026-02-28 16:04:56','农家风味扒糕','搭配蒜汁更香浓','upload/news_picture8.jpg','宋街荞麦面扒糕酸甜麻辣清爽开胃','发布人8','upload/news_headportrait8.jpg','美食',8);
/*!40000 ALTER TABLE `news` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `newstype`
--

DROP TABLE IF EXISTS `newstype`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `newstype` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `typename` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类名称',
  PRIMARY KEY (`id`),
  KEY `newstype_5659` (`typename`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='资讯分类';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `newstype`
--

LOCK TABLES `newstype` WRITE;
/*!40000 ALTER TABLE `newstype` DISABLE KEYS */;
INSERT INTO `newstype` VALUES (1,'2026-02-28 16:04:56','景点'),(2,'2026-02-28 16:04:56','交通'),(3,'2026-02-28 16:04:56','美食'),(4,'2026-02-28 16:04:56','美食'),(5,'2026-02-28 16:04:56','交通'),(6,'2026-02-28 16:04:56','配套'),(7,'2026-02-28 16:04:56','景点'),(8,'2026-02-28 16:04:56','美食');
/*!40000 ALTER TABLE `newstype` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pingjiaxinxi`
--

DROP TABLE IF EXISTS `pingjiaxinxi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pingjiaxinxi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿名称',
  `pingjiatupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '评价图片',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间类型',
  `pingfen` int(11) NOT NULL COMMENT '评分',
  `pingjianeirong` longtext COLLATE utf8mb4_unicode_ci COMMENT '评价内容',
  `zhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账号',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `shouji` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机',
  `pingjiashijian` datetime DEFAULT NULL COMMENT '评价时间',
  `crossuserid` bigint(20) DEFAULT NULL COMMENT '跨表用户id',
  `crossrefid` bigint(20) DEFAULT NULL COMMENT '跨表主键id',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='评价信息';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pingjiaxinxi`
--

LOCK TABLES `pingjiaxinxi` WRITE;
/*!40000 ALTER TABLE `pingjiaxinxi` DISABLE KEYS */;
INSERT INTO `pingjiaxinxi` VALUES (1,'2026-02-28 16:04:56','民宿编号1','茶园物语','upload/pingjiaxinxi_pingjiatupian1.jpg,upload/pingjiaxinxi_pingjiatupian2.jpg,upload/pingjiaxinxi_pingjiatupian3.jpg','106','华悦诚','家庭房',5,'评价内容1','001','杨洁','13478901234','2026-03-01 00:04:56',1,1,''),(2,'2026-02-28 16:04:56','民宿编号2','沙漠星空','upload/pingjiaxinxi_pingjiatupian2.jpg,upload/pingjiaxinxi_pingjiatupian3.jpg,upload/pingjiaxinxi_pingjiatupian4.jpg','103','顺康达','圆床房',5,'评价内容2','004','林小雨','13512345678','2026-03-01 00:04:56',2,2,''),(3,'2026-02-28 16:04:56','民宿编号3','森林木屋','upload/pingjiaxinxi_pingjiatupian3.jpg,upload/pingjiaxinxi_pingjiatupian4.jpg,upload/pingjiaxinxi_pingjiatupian5.jpg','108','乐安居','大床房',5,'评价内容3','006','孙伟','13523456789','2026-03-01 00:04:56',3,3,''),(4,'2026-02-28 16:04:56','民宿编号4','温泉雅居','upload/pingjiaxinxi_pingjiatupian4.jpg,upload/pingjiaxinxi_pingjiatupian5.jpg,upload/pingjiaxinxi_pingjiatupian6.jpg','102','新启航','和室房',5,'评价内容4','008','徐婷','13434567890','2026-03-01 00:04:56',4,4,''),(5,'2026-02-28 16:04:56','民宿编号5','星空营地','upload/pingjiaxinxi_pingjiatupian5.jpg,upload/pingjiaxinxi_pingjiatupian6.jpg,upload/pingjiaxinxi_pingjiatupian7.jpg','101','和美居','帐篷房',5,'评价内容5','002','董珊','13590123456','2026-03-01 00:04:56',5,5,''),(6,'2026-02-28 16:04:56','民宿编号6','梯田云阶','upload/pingjiaxinxi_pingjiatupian6.jpg,upload/pingjiaxinxi_pingjiatupian7.jpg,upload/pingjiaxinxi_pingjiatupian8.jpg','107','鑫瑞祥','套房',5,'评价内容6','007','陈浩','13412345678','2026-03-01 00:04:56',6,6,''),(7,'2026-02-28 16:04:56','民宿编号7','溪谷人家','upload/pingjiaxinxi_pingjiatupian7.jpg,upload/pingjiaxinxi_pingjiatupian8.jpg,upload/pingjiaxinxi_pingjiatupian1.jpg','104','聚福源','双床房',5,'评价内容7','005','张嘉怡','13490123456','2026-03-01 00:04:56',7,7,''),(8,'2026-02-28 16:04:56','民宿编号8','渔村故事','upload/pingjiaxinxi_pingjiatupian8.jpg,upload/pingjiaxinxi_pingjiatupian1.jpg,upload/pingjiaxinxi_pingjiatupian2.jpg','105','优尚汇','家庭房',5,'评价内容8','003','赵子轩','13423456789','2026-03-01 00:04:56',8,8,'');
/*!40000 ALTER TABLE `pingjiaxinxi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `quxiaoyuding`
--

DROP TABLE IF EXISTS `quxiaoyuding`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `quxiaoyuding` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `minsubianhao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿编号',
  `minsumingcheng` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '民宿名称',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `shangjiazhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家账号',
  `shangjiamingcheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家名称',
  `fangjianleixing` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '房间类型',
  `jiage` double DEFAULT NULL COMMENT '价格/天',
  `ruzhutianshu` int(11) NOT NULL COMMENT '入住天数',
  `dingdanjine` double DEFAULT NULL COMMENT '订单金额',
  `quxiaoshijian` datetime DEFAULT NULL COMMENT '取消时间',
  `zhanghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账号',
  `xingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '姓名',
  `shouji` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机',
  `startdate` date DEFAULT NULL COMMENT '入住间时',
  `enddate` date DEFAULT NULL COMMENT '结束时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='取消预订';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `quxiaoyuding`
--

LOCK TABLES `quxiaoyuding` WRITE;
/*!40000 ALTER TABLE `quxiaoyuding` DISABLE KEYS */;
INSERT INTO `quxiaoyuding` VALUES (1,'2026-02-28 16:04:56','民宿编号1','茶园物语','upload/quxiaoyuding_tupian1.jpg,upload/quxiaoyuding_tupian2.jpg,upload/quxiaoyuding_tupian3.jpg','106','华悦诚','家庭房',588,10,49,'2026-03-01 00:04:56','001','杨洁','13478901234','2026-03-01','2026-03-01'),(2,'2026-02-28 16:04:56','民宿编号2','沙漠星空','upload/quxiaoyuding_tupian2.jpg,upload/quxiaoyuding_tupian3.jpg,upload/quxiaoyuding_tupian4.jpg','103','顺康达','圆床房',728,11,78,'2026-03-01 00:04:56','004','林小雨','13512345678','2026-03-01','2026-03-01'),(3,'2026-02-28 16:04:56','民宿编号3','森林木屋','upload/quxiaoyuding_tupian3.jpg,upload/quxiaoyuding_tupian4.jpg,upload/quxiaoyuding_tupian5.jpg','108','乐安居','大床房',628,14,93,'2026-03-01 00:04:56','006','孙伟','13523456789','2026-03-01','2026-03-01'),(4,'2026-02-28 16:04:56','民宿编号4','温泉雅居','upload/quxiaoyuding_tupian4.jpg,upload/quxiaoyuding_tupian5.jpg,upload/quxiaoyuding_tupian6.jpg','102','新启航','和室房',868,12,95,'2026-03-01 00:04:56','008','徐婷','13434567890','2026-03-01','2026-03-01'),(5,'2026-02-28 16:04:56','民宿编号5','星空营地','upload/quxiaoyuding_tupian5.jpg,upload/quxiaoyuding_tupian6.jpg,upload/quxiaoyuding_tupian7.jpg','101','和美居','帐篷房',628,3,92,'2026-03-01 00:04:56','002','董珊','13590123456','2026-03-01','2026-03-01'),(6,'2026-02-28 16:04:56','民宿编号6','梯田云阶','upload/quxiaoyuding_tupian6.jpg,upload/quxiaoyuding_tupian7.jpg,upload/quxiaoyuding_tupian8.jpg','107','鑫瑞祥','套房',888,2,72,'2026-03-01 00:04:56','007','陈浩','13412345678','2026-03-01','2026-03-01'),(7,'2026-02-28 16:04:56','民宿编号7','溪谷人家','upload/quxiaoyuding_tupian7.jpg,upload/quxiaoyuding_tupian8.jpg,upload/quxiaoyuding_tupian1.jpg','104','聚福源','双床房',568,20,68,'2026-03-01 00:04:56','005','张嘉怡','13490123456','2026-03-01','2026-03-01'),(8,'2026-02-28 16:04:56','民宿编号8','渔村故事','upload/quxiaoyuding_tupian8.jpg,upload/quxiaoyuding_tupian1.jpg,upload/quxiaoyuding_tupian2.jpg','105','优尚汇','家庭房',588,28,48,'2026-03-01 00:04:56','003','赵子轩','13423456789','2026-03-01','2026-03-01');
/*!40000 ALTER TABLE `quxiaoyuding` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shangjia`
--

DROP TABLE IF EXISTS `shangjia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `shangjia` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `shangjiazhanghao` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商家账号',
  `mima` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `shangjiamingcheng` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商家名称',
  `fuzeren` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '负责人',
  `zizhicailiao` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '资质材料',
  `touxiang` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '头像',
  `shangjiadianhua` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '商家电话',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '审核回复',
  PRIMARY KEY (`id`),
  UNIQUE KEY `shangjiazhanghao` (`shangjiazhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='民宿商家';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shangjia`
--

LOCK TABLES `shangjia` WRITE;
/*!40000 ALTER TABLE `shangjia` DISABLE KEYS */;
INSERT INTO `shangjia` VALUES (21,'2026-02-28 16:04:56','106','123456','华悦诚','王明','','upload/shangjia_touxiang1.jpg','15267890123','是',''),(22,'2026-02-28 16:04:56','103','123456','顺康达','陈明','','upload/shangjia_touxiang2.jpg','15212345678','是',''),(23,'2026-02-28 16:04:56','108','123456','乐安居','李娜与','','upload/shangjia_touxiang3.jpg','13890123456','是',''),(24,'2026-02-28 16:04:56','102','123456','新启航','刘芳','','upload/shangjia_touxiang4.jpg','13790123456','是',''),(25,'2026-02-28 16:04:56','101','123456','和美居','赵伟','','upload/shangjia_touxiang5.jpg','15178901234','是',''),(26,'2026-02-28 16:04:56','107','123456','鑫瑞祥','刘强','','upload/shangjia_touxiang6.jpg','13023456789','是',''),(27,'2026-02-28 16:04:56','104','123456','聚福源','李军','','upload/shangjia_touxiang7.jpg','13765432109','是',''),(28,'2026-02-28 16:04:56','105','123456','优尚汇','王强','','upload/shangjia_touxiang8.jpg','13290123456','是','');
/*!40000 ALTER TABLE `shangjia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storeup`
--

DROP TABLE IF EXISTS `storeup`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `storeup` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `refid` bigint(20) DEFAULT NULL COMMENT '商品id',
  `tablename` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '表名',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '名称',
  `picture` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `type` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '1' COMMENT '类型',
  `inteltype` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '推荐类型',
  `remark` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='收藏表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storeup`
--

LOCK TABLES `storeup` WRITE;
/*!40000 ALTER TABLE `storeup` DISABLE KEYS */;
/*!40000 ALTER TABLE `storeup` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `token`
--

DROP TABLE IF EXISTS `token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `token` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `username` varchar(100) NOT NULL COMMENT '用户名',
  `tablename` varchar(100) DEFAULT NULL COMMENT '表名',
  `role` varchar(100) DEFAULT NULL COMMENT '角色',
  `token` varchar(255) NOT NULL COMMENT '密码',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '新增时间',
  `expiratedtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '过期时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='token表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `token`
--

LOCK TABLES `token` WRITE;
/*!40000 ALTER TABLE `token` DISABLE KEYS */;
/*!40000 ALTER TABLE `token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `password` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `role` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '管理员' COMMENT '角色',
  `image` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2026-02-28 16:04:56','admin','admin','管理员','upload/image1.jpg');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yonghu`
--

DROP TABLE IF EXISTS `yonghu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yonghu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `zhanghao` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '账号',
  `mima` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `touxiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `xingming` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '姓名',
  `xingbie` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '性别',
  `shouji` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '手机',
  `nianling` int(11) DEFAULT NULL COMMENT '年龄',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '审核回复',
  PRIMARY KEY (`id`),
  UNIQUE KEY `zhanghao` (`zhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yonghu`
--

LOCK TABLES `yonghu` WRITE;
/*!40000 ALTER TABLE `yonghu` DISABLE KEYS */;
INSERT INTO `yonghu` VALUES (11,'2026-02-28 16:04:56','001','123456','upload/yonghu_touxiang1.jpg','杨洁','男','15267890123',31,'是',''),(12,'2026-02-28 16:04:56','004','123456','upload/yonghu_touxiang2.jpg','林小雨','女','15212345678',27,'是',''),(13,'2026-02-28 16:04:56','006','123456','upload/yonghu_touxiang3.jpg','孙伟','女','13890123456',28,'是',''),(14,'2026-02-28 16:04:56','008','123456','upload/yonghu_touxiang4.jpg','徐婷','女','13790123456',35,'是',''),(15,'2026-02-28 16:04:56','002','123456','upload/yonghu_touxiang5.jpg','董珊','男','15178901234',50,'是',''),(16,'2026-02-28 16:04:56','007','123456','upload/yonghu_touxiang6.jpg','陈浩','女','13023456789',29,'是',''),(17,'2026-02-28 16:04:56','005','123456','upload/yonghu_touxiang7.jpg','张嘉怡','男','13765432109',45,'是',''),(18,'2026-02-28 16:04:56','003','123456','upload/yonghu_touxiang8.jpg','赵子轩','男','13290123456',30,'是','');
/*!40000 ALTER TABLE `yonghu` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-06  8:33:28
