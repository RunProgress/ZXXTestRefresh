# ZXXRefreshAniamtion

[![CI Status](https://img.shields.io/travis/RunProgress/ZXXRefreshAniamtion.svg?style=flat)](https://travis-ci.org/RunProgress/ZXXRefreshAniamtion)
[![Version](https://img.shields.io/cocoapods/v/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)
[![License](https://img.shields.io/cocoapods/l/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)
[![Platform](https://img.shields.io/cocoapods/p/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)

## 项目简介

ZXXRefreshAniamtion 是一个 iOS 平台的下拉刷新动画库，提供了美观、流畅的下拉刷新动画效果。该库使用 Objective-C 编写，支持所有基于 UIScrollView 的控件（如 UITableView、UICollectionView 等）。

## 功能特点

- 美观的四色圆点动画效果
- 流畅的下拉交互体验
- 简单易用的 API 接口
- 支持自定义刷新回调
- 完全兼容 iOS 标准控件

## 动画效果

- **下拉阶段**：随着下拉距离的增加，四个彩色圆点依次显示，连接线逐渐绘制
- **释放阶段**：当下拉到足够距离时，自动触发刷新
- **刷新阶段**：显示旋转动画和圆点移动效果
- **结束阶段**：刷新完成后自动恢复初始状态

## 安装方法

### 使用 CocoaPods

ZXXRefreshAniamtion 可通过 [CocoaPods](https://cocoapods.org) 安装。在 Podfile 中添加以下行：

```ruby
pod 'ZXXRefreshAniamtion'
```

然后运行：

```bash
pod install
```

## 使用示例

### 基本用法

```objective-c
// 导入头文件
#import "UIScrollView+ZXXPullRefresh.h"

// 为 UIScrollView 添加下拉刷新
[self.tableView addRefreshHeaderWithHandler:^{    
    // 在这里执行刷新操作
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(2.0 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{        
        // 刷新完成后调用 endRefreshing 结束刷新        
    });
}];
```

### 结束刷新

刷新操作完成后，系统会自动结束刷新状态。

## 核心实现

### 主要文件

- [UIScrollView+ZXXPullRefresh.h](file:///workspace/ZXXRefreshAniamtion/Classes/UIScrollView+ZXXPullRefresh.h) - 为 UIScrollView 添加下拉刷新功能的分类
- [UIScrollView+ZXXPullRefresh.m](file:///workspace/ZXXRefreshAniamtion/Classes/UIScrollView+ZXXPullRefresh.m) - 分类的实现
- [XXFreshAnimationHeader.h](file:///workspace/ZXXRefreshAniamtion/Classes/XXFreshAnimationHeader.h) - 刷新动画头视图
- [XXFreshAnimationHeader.m](file:///workspace/ZXXRefreshAniamtion/Classes/XXFreshAnimationHeader.m) - 刷新动画的核心实现

### 实现原理

1. **监听滚动事件**：通过 KVO 监听 UIScrollView 的 contentOffset 和 isDragging 属性
2. **计算下拉距离**：根据 contentOffset 计算用户下拉的距离
3. **动画状态管理**：根据下拉距离控制动画的不同状态
4. **触发刷新**：当下拉距离达到阈值且用户释放时，触发刷新回调
5. **刷新动画**：在刷新过程中显示旋转和点移动的动画效果

## 技术特点

- 使用 CAShapeLayer 绘制动画元素
- 采用 CAKeyframeAnimation 和 CABasicAnimation 实现流畅动画
- 通过分类方式为 UIScrollView 添加功能，无侵入性
- 合理的代码结构和清晰的逻辑流程

## 示例项目

项目包含一个示例应用，位于 Example 目录。要运行示例项目，请克隆仓库并在 Example 目录中运行 `pod install`，然后打开 Xcode 项目。

## 要求

- iOS 8.0+
- Xcode 8.0+
- Objective-C

## 作者

RunProgress, zhangxo0514@163.com

## 许可证

ZXXRefreshAniamtion 采用 MIT 许可证。详见 LICENSE 文件。