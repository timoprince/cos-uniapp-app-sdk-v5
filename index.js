/**
 * COS uni-app SDK 入口
 * 基于 cos-wx-sdk-v5 完整重构，将所有 wx.xxx 替换为 uni.xxx
 *
 * 使用方法与 cos-wx-sdk-v5 完全一致
 * 文档：https://cloud.tencent.com/document/product/436/31953
 */

// ES Module 导入
import COS from './src/cos.js';

// ES Module 导出
export default COS;
export { COS };
