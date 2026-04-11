//
//  UIScrollView+ZXXPullRefresh.m
//  ZXAnimationRefresh
//
//  Created by zhang on 2017/4/10.
//  Copyright © 2017年 zhang. All rights reserved.
//

#import "UIScrollView+ZXXPullRefresh.h"
#import "XXFreshAnimationHeader.h"
#import <objc/runtime.h>

@implementation UIScrollView (ZXXPullRefresh)

+ (void)load
{
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{        
        SEL originSelector = NSSelectorFromString(@"dealloc");
        SEL exchangeSelector = NSSelectorFromString(@"zxx_dealloc");
        Method originMethod = class_getInstanceMethod([self class], originSelector);
        Method exchangeMethod = class_getInstanceMethod([self class], exchangeSelector);
        
        BOOL addResult = class_addMethod([self class], originSelector, method_getImplementation(exchangeMethod), method_getTypeEncoding(exchangeMethod));
        if (addResult) {
            class_replaceMethod([self class], exchangeSelector, method_getImplementation(originMethod), method_getTypeEncoding(originMethod));
        }
        else{
            method_exchangeImplementations(originMethod, exchangeMethod);
        }
    });
}

- (void)setHeader:(XXFreshAnimationHeader *)header
{
    objc_setAssociatedObject(self, @selector(header), header, OBJC_ASSOCIATION_RETAIN_NONATOMIC);
}

- (XXFreshAnimationHeader *)header
{
    return objc_getAssociatedObject(self, @selector(header));
}

- (void)addRefreshHeaderWithHandler:(void (^)())handler {
    // 先移除旧的header
    if (self.header) {
        [self.header removeFromSuperview];
        self.header = nil;
    }
    
    XXFreshAnimationHeader *header = [XXFreshAnimationHeader new];
    header.refreshHandler = handler;
    self.header = header;
    header.center = CGPointMake(self.bounds.size.width / 2.0, header.center.y);
    [self insertSubview:header atIndex:0];
}

- (void)zxx_dealloc{
    @try {
        if (self.header) {
            [self removeObserver:self.header forKeyPath:@"contentOffset"];
            [self removeObserver:self.header forKeyPath:@"isDragging"];
            self.header = nil;
        }
    } @catch (NSException *exception) {
        NSLog(@"移除观察者异常: %@", exception);
    } @finally {
        [self zxx_dealloc];
    }
}

@end
