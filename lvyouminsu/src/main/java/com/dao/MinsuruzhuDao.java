package com.dao;

import com.entity.MinsuruzhuEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.entity.vo.MinsuruzhuVO;
import com.entity.view.MinsuruzhuView;


/**
 * 民宿入住
 * 
 * @author 
 * @email 
 * @date 2026-03-01 00:04:18
 */
public interface MinsuruzhuDao extends BaseMapper<MinsuruzhuEntity> {
	
	List<MinsuruzhuVO> selectListVO(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);
	
	MinsuruzhuVO selectVO(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);
	
	List<MinsuruzhuView> selectListView(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);

	List<MinsuruzhuView> selectListView(Pagination page,@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);

	
	MinsuruzhuView selectView(@Param("ew") Wrapper<MinsuruzhuEntity> wrapper);
	

}
