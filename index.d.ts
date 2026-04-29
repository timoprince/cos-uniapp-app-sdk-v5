/**
 * COS uni-app SDK 类型声明文件
 * 
 * 提供完整的 TypeScript 类型支持
 * 基于 cos-wx-sdk-v5 重构，适配 uni-app 全平台
 */

// ==================== 配置相关类型 ====================

/**
 * COS 初始化配置
 */
export interface COSConfig {
  /** 临时密钥获取函数（推荐使用） */
  getAuthorization?: (options: AuthOptions, callback: (auth: AuthResult) => void) => void;
  
  /** 固定密钥 - SecretId（不推荐，仅用于测试） */
  SecretId?: string;
  
  /** 固定密钥 - SecretKey（不推荐，仅用于测试） */
  SecretKey?: string;
  
  /** 安全令牌 */
  SecurityToken?: string;
  
  /** 分块上传时，每片的字节数大小，默认 1MB */
  ChunkSize?: number;
  
  /** 使用分片上传的阈值，默认 1MB */
  SliceSize?: number;
  
  /** 控制文件上传并发数，默认 3 */
  FileParallelLimit?: number;
  
  /** 控制单个文件分片上传并发数，默认 3 */
  ChunkParallelLimit?: number;
  
  /** 分片上传失败重试次数，默认 2 */
  ChunkRetryTimes?: number;
  
  /** 上传进度回调频率，单位 ms，默认 1000 */
  ProgressInterval?: number;
  
  /** 自定义域名 */
  Domain?: string;
  
  /** 请求协议，默认 https: */
  Protocol?: string;
  
  /** 超时时间，单位毫秒，默认 0（不超时） */
  Timeout?: number;
  
  /** 其他配置项 */
  [key: string]: any;
}

/**
 * 临时密钥获取选项
 */
export interface AuthOptions {
  Bucket?: string;
  Region?: string;
  Method?: string;
  Key?: string;
  Query?: Record<string, any>;
  Headers?: Record<string, any>;
  [key: string]: any;
}

/**
 * 临时密钥结果
 */
export interface AuthResult {
  /** 临时 SecretId */
  TmpSecretId: string;
  
  /** 临时 SecretKey */
  TmpSecretKey: string;
  
  /** 安全令牌 */
  SecurityToken?: string;
  
  /** 密钥生效时间，Unix 时间戳 */
  StartTime?: number;
  
  /** 密钥失效时间，Unix 时间戳 */
  ExpiredTime?: number;
  
  /** 过期时间（秒） */
  Expiration?: string;
}

// ==================== 上传相关类型 ====================

/**
 * 上传文件选项
 */
export interface UploadFileOptions {
  /** 存储桶名称，格式：BucketName-APPID */
  Bucket: string;
  
  /** 地域，例如：ap-beijing */
  Region: string;
  
  /** 对象键（文件名），例如：demo.jpg */
  Key: string;
  
  /** 文件路径（uni-app 使用） */
  FilePath: string;
  
  /** 文件内容（可选，Body 和 FilePath 二选一） */
  Body?: ArrayBuffer | string;
  
  /** 使用分片上传的阈值，默认 1MB */
  SliceSize?: number;
  
  /** 上传进度回调 */
  onProgress?: (progressData: ProgressData) => void;
  
  /** 任务状态改变回调 */
  onTaskReady?: (taskId: string) => void;
  
  /** 对象的存储类型 */
  StorageClass?: 'STANDARD' | 'STANDARD_IA' | 'ARCHIVE' | 'DEEP_ARCHIVE';
  
  /** 自定义头部 */
  Headers?: Record<string, string>;
  
  /** 其他选项 */
  [key: string]: any;
}

/**
 * 上传进度数据
 */
export interface ProgressData {
  /** 已上传字节数 */
  loaded: number;
  
  /** 总字节数 */
  total: number;
  
  /** 上传速度，字节/秒 */
  speed: number;
  
  /** 上传进度，0-1 之间的小数 */
  percent: number;
}

/**
 * 上传结果
 */
export interface UploadResult {
  /** HTTP 状态码 */
  statusCode: number;
  
  /** 响应头 */
  headers: Record<string, string>;
  
  /** 文件访问地址 */
  Location: string;
  
  /** 文件的实体标签 */
  ETag: string;
  
  /** 版本 ID */
  VersionId?: string;
  
  /** 请求 ID */
  RequestId?: string;
  
  /** 其他字段 */
  [key: string]: any;
}

// ==================== 下载相关类型 ====================

/**
 * 获取对象 URL 选项
 */
export interface GetObjectUrlOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 对象键 */
  Key: string;
  
  /** 是否获取带签名的 URL */
  Sign?: boolean;
  
  /** 签名有效期（秒），默认 900 */
  Expires?: number;
  
  /** 请求方法 */
  Method?: string;
  
  /** 查询参数 */
  Query?: Record<string, any>;
  
  /** 请求头 */
  Headers?: Record<string, any>;
}

/**
 * 获取对象 URL 结果
 */
export interface GetObjectUrlResult {
  /** 对象 URL */
  Url: string;
}

/**
 * 获取对象选项
 */
export interface GetObjectOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 对象键 */
  Key: string;
  
  /** 响应数据类型 */
  DataType?: 'text' | 'blob' | 'arraybuffer';
  
  /** 下载进度回调 */
  onProgress?: (progressData: ProgressData) => void;
  
  /** 其他选项 */
  [key: string]: any;
}

// ==================== 删除相关类型 ====================

/**
 * 删除对象选项
 */
export interface DeleteObjectOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 对象键 */
  Key: string;
  
  /** 版本 ID */
  VersionId?: string;
}

/**
 * 删除对象结果
 */
export interface DeleteObjectResult {
  /** HTTP 状态码 */
  statusCode: number;
  
  /** 响应头 */
  headers: Record<string, string>;
  
  /** 请求 ID */
  RequestId?: string;
}

/**
 * 批量删除对象选项
 */
export interface DeleteMultipleObjectOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 要删除的对象列表 */
  Objects: Array<{
    Key: string;
    VersionId?: string;
  }>;
  
  /** 是否静默模式 */
  Quiet?: boolean;
}

// ==================== 查询相关类型 ====================

/**
 * 查询对象元数据选项
 */
export interface HeadObjectOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 对象键 */
  Key: string;
  
  /** 版本 ID */
  VersionId?: string;
}

/**
 * 查询对象元数据结果
 */
export interface HeadObjectResult {
  /** HTTP 状态码 */
  statusCode: number;
  
  /** 响应头 */
  headers: Record<string, string>;
  
  /** 请求 ID */
  RequestId?: string;
}

/**
 * 获取存储桶对象列表选项
 */
export interface GetBucketOptions {
  /** 存储桶名称 */
  Bucket: string;
  
  /** 地域 */
  Region: string;
  
  /** 前缀匹配 */
  Prefix?: string;
  
  /** 定界符 */
  Delimiter?: string;
  
  /** 起始对象键 */
  Marker?: string;
  
  /** 单次返回最大条目数 */
  MaxKeys?: number;
  
  /** 编码格式 */
  EncodingType?: string;
}

/**
 * 存储桶对象列表结果
 */
export interface GetBucketResult {
  /** 对象列表 */
  Contents: Array<{
    Key: string;
    LastModified: string;
    ETag: string;
    Size: number;
    Owner?: {
      ID: string;
      DisplayName: string;
    };
    StorageClass: string;
  }>;
  
  /** 公共前缀列表 */
  CommonPrefixes?: Array<{
    Prefix: string;
  }>;
  
  /** 是否截断 */
  IsTruncated: boolean;
  
  /** 下一个标记 */
  NextMarker?: string;
  
  [key: string]: any;
}

// ==================== 错误类型 ====================

/**
 * COS 错误
 */
export interface COSError {
  /** 错误码 */
  code?: string;
  
  /** 错误名称 */
  name?: string;
  
  /** 错误消息 */
  message?: string;
  
  /** HTTP 状态码 */
  statusCode?: number;
  
  /** 错误详情 */
  error?: any;
  
  /** 请求 ID */
  RequestId?: string;
}

// ==================== COS 主类 ====================

/**
 * COS SDK 主类
 */
declare class COS {
  /**
   * 构造函数
   * @param config - COS 配置
   */
  constructor(config: COSConfig);

  // ===== 上传相关方法 =====

  /**
   * 上传文件（推荐使用，会自动选择简单上传或分片上传）
   */
  uploadFile(
    options: UploadFileOptions,
    callback?: (err: COSError | null, data: UploadResult) => void
  ): Promise<UploadResult>;

  /**
   * 简单上传对象
   */
  putObject(
    options: UploadFileOptions,
    callback?: (err: COSError | null, data: UploadResult) => void
  ): Promise<UploadResult>;

  /**
   * 分片上传（uni-app 会自动降级为简单上传）
   */
  sliceUploadFile(
    options: UploadFileOptions,
    callback?: (err: COSError | null, data: UploadResult) => void
  ): Promise<UploadResult>;

  // ===== 下载相关方法 =====

  /**
   * 下载对象
   */
  getObject(
    options: GetObjectOptions,
    callback?: (err: COSError | null, data: any) => void
  ): Promise<any>;

  /**
   * 获取对象 URL
   */
  getObjectUrl(
    options: GetObjectUrlOptions,
    callback?: (err: COSError | null, data: GetObjectUrlResult) => void
  ): GetObjectUrlResult;

  // ===== 删除相关方法 =====

  /**
   * 删除单个对象
   */
  deleteObject(
    options: DeleteObjectOptions,
    callback?: (err: COSError | null, data: DeleteObjectResult) => void
  ): Promise<DeleteObjectResult>;

  /**
   * 批量删除对象
   */
  deleteMultipleObject(
    options: DeleteMultipleObjectOptions,
    callback?: (err: COSError | null, data: any) => void
  ): Promise<any>;

  // ===== 查询相关方法 =====

  /**
   * 查询对象元数据
   */
  headObject(
    options: HeadObjectOptions,
    callback?: (err: COSError | null, data: HeadObjectResult) => void
  ): Promise<HeadObjectResult>;

  /**
   * 获取存储桶对象列表
   */
  getBucket(
    options: GetBucketOptions,
    callback?: (err: COSError | null, data: GetBucketResult) => void
  ): Promise<GetBucketResult>;

  // ===== 静态属性和方法 =====

  /** SDK 版本号 */
  static version: string;

  /** 工具函数 */
  static util: {
    /** MD5 计算 */
    md5: (data: any) => string;
    
    /** XML 转 JSON */
    xml2json: (xml: string) => any;
    
    /** JSON 转 XML */
    json2xml: (json: any) => string;
    
    /** Base64 编码 */
    encodeBase64: (str: string, safe?: boolean) => string;
  };

  /** 获取授权签名 */
  static getAuthorization: (options: any) => string;

  /** 其他方法 */
  [key: string]: any;
}

// ==================== 默认导出 ====================

export default COS;
export { COS };

