package com.entity.view;

import com.entity.PingjiaxinxiEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.utils.EncryptUtil;
 

/**
 * 评价信息
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-03-01 00:04:19
 */
@TableName("pingjiaxinxi")
public class PingjiaxinxiView  extends PingjiaxinxiEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public PingjiaxinxiView(){
	}
 
 	public PingjiaxinxiView(PingjiaxinxiEntity pingjiaxinxiEntity){
 	try {
			BeanUtils.copyProperties(this, pingjiaxinxiEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}


}
