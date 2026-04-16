# ZXXRefreshAniamtion

[![CI Status](https://img.shields.io/travis/RunProgress/ZXXRefreshAniamtion.svg?style=flat)](https://travis-ci.org/RunProgress/ZXXRefreshAniamtion)
[![Version](https://img.shields.io/cocoapods/v/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)
[![License](https://img.shields.io/cocoapods/l/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)
[![Platform](https://img.shields.io/cocoapods/p/ZXXRefreshAniamtion.svg?style=flat)](https://cocoapods.org/pods/ZXXRefreshAniamtion)

一个带有精美旋转动画的 iOS 下拉刷新控件。

## 简介

ZXXRefreshAniamtion 是一个轻量级的 iOS 下拉刷新库，为 UIScrollView 及其子类（如 UITableView、UICollectionView）提供了一个优雅的彩色圆点旋转动画刷新效果。

## 功能特点

- 🎨 精美的彩色圆点动画效果
- 🔄 流畅的旋转动画
- 📱 简单易用的 API
- 🔧 自动内存管理
- 🎯 支持所有 UIScrollView 子类

## 示例

要运行示例项目，请克隆该仓库，然后在 Example 目录中运行 `pod install`。

## 系统要求

- iOS 8.0+
- Xcode 8.0+

## 安装

ZXXRefreshAniamtion 可通过 [CocoaPods](https://cocoapods.org) 获得。要安装它，只需将以下行添加到您的 Podfile 中：

```ruby
pod 'ZXXRefreshAniamtion'
```

## 使用方法

### 基本用法

```objc
// 引入头文件
#import "UIScrollView+ZXXPullRefresh.h"

// 为 scrollView 添加下拉刷新
[self.tableView addRefreshHeaderWithHandler:^{
    // 在这里执行刷新操作，例如网络请求
    NSLog(@"开始刷新...");
    
    // 模拟网络请求延迟
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(2.0 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
        // 刷新完成后调用
        [self.tableView.header endRefreshing];
    });
}];
```

### 核心类说明

- [UIScrollView+ZXXPullRefresh](file:///workspace/ZXXRefreshAniamtion/Classes/UIScrollView+ZXXPullRefresh.h)：UIScrollView 的分类，提供添加刷新头的便捷方法
- [XXFreshAnimationHeader](file:///workspace/ZXXRefreshAniamtion/Classes/XXFreshAnimationHeader.h)：刷新头视图，包含动画效果和刷新逻辑

## 作者

RunProgress, zhangxo0514@163.com

## 许可证

ZXXRefreshAniamtion 采用 MIT 许可证。有关详细信息，请参阅 LICENSE 文件。
