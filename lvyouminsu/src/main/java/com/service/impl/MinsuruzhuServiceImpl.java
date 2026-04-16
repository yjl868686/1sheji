package com.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.utils.PageUtils;
import com.utils.Query;


import com.dao.MinsuruzhuDao;
import com.entity.MinsuruzhuEntity;
import com.service.MinsuruzhuService;
import com.entity.vo.MinsuruzhuVO;
import com.entity.view.MinsuruzhuView;

@Service("minsuruzhuService")
public class MinsuruzhuServiceImpl extends ServiceImpl<MinsuruzhuDao, MinsuruzhuEntity> implements MinsuruzhuService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<MinsuruzhuEntity> page = this.selectPage(
                new Query<MinsuruzhuEntity>(params).getPage(),
                new EntityWrapper<MinsuruzhuEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<MinsuruzhuEntity> wrapper) {
		  Page<MinsuruzhuView> page =new Query<MinsuruzhuView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}

    
    @Override
	public List<MinsuruzhuVO> selectListVO(Wrapper<MinsuruzhuEntity> wrapper) {
 		return baseMapper.selectListVO(wrapper);
	}
	
	@Override
	public MinsuruzhuVO selectVO(Wrapper<MinsuruzhuEntity> wrapper) {
 		return baseMapper.selectVO(wrapper);
	}
	
	@Override
	public List<MinsuruzhuView> selectListView(Wrapper<MinsuruzhuEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public MinsuruzhuView selectView(Wrapper<MinsuruzhuEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
