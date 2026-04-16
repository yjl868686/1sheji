package com.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.utils.PageUtils;
import com.entity.MinsuruzhuEntity;
import java.util.List;
import java.util.Map;
import com.entity.vo.MinsuruzhuVO;
import org.apache.ibatis.annotations.Param;
import com.entity.view.MinsuruzhuView;


/**
 * 民宿入住
 *
 * @author 
 * @email 
 * @date 2026-03-01 00:04:18
 */
public interface MinsuruzhuService extends IService<MinsuruzhuEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<MinsuruzhuVO> selectListVO(Wrapper<MinsuruzhuEntity> wrapper);
   	
   	MinsuruzhuVO selectVO(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);
   	
   	List<MinsuruzhuView> selectListView(Wrapper<MinsuruzhuEntity> wrapper);
   	
   	MinsuruzhuView selectView(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<MinsuruzhuEntity> wrapper);

   	

}

