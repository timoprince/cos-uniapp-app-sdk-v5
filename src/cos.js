/**
 * COS uni-app SDK - 主入口
 * 基于 cos-wx-sdk-v5 重构，将 wx.xxx 替换为 uni.xxx
 */
'use strict';

import util from './util.js';
import event from './event.js';
import task from './task.js';
import base from './base.js';
import advance from './advance.js';
import pkg from '../package.json';

var defaultOptions = {
  SecretId: '',
  SecretKey: '',
  SecurityToken: '',
  StartTime: 0,
  ExpiredTime: 0,
  ChunkRetryTimes: 2,
  FileParallelLimit: 3,
  ChunkParallelLimit: 3,
  ChunkSize: 1024 * 1024,
  SliceSize: 1024 * 1024,
  CopyChunkParallelLimit: 20,
  CopyChunkSize: 1024 * 1024 * 10,
  CopySliceSize: 1024 * 1024 * 10,
  MaxPartNumber: 10000,
  ProgressInterval: 1000,
  UploadQueueSize: 10000,
  Domain: '',
  ServiceDomain: '',
  Protocol: '',
  CompatibilityMode: false,
  ForcePathStyle: false,
  Timeout: 0,
  CorrectClockSkew: true,
  SystemClockOffset: 0,
  UploadCheckContentMd5: false,
  UploadAddMetaMd5: false,
  UploadIdCacheLimit: 50,
  UseAccelerate: false,
  ForceSignHost: true,
  HttpDNSServiceId: '',
  SimpleUploadMethod: 'postObject',
  AutoSwitchHost: false,
  CopySourceParser: null,
  ObjectKeySimplifyCheck: true,
  DeepTracker: false,
  TrackerDelay: 5000,
  CustomId: '',
  BeaconReporter: null,
  ClsReporter: null,
};

var COS = function (options) {
  this.options = util.extend(util.clone(defaultOptions), options || {});
  this.options.FileParallelLimit = Math.max(1, this.options.FileParallelLimit);
  this.options.ChunkParallelLimit = Math.max(1, this.options.ChunkParallelLimit);
  this.options.ChunkRetryTimes = Math.max(0, this.options.ChunkRetryTimes);
  this.options.ChunkSize = Math.max(1024 * 1024, this.options.ChunkSize);
  this.options.CopyChunkParallelLimit = Math.max(1, this.options.CopyChunkParallelLimit);
  this.options.CopyChunkSize = Math.max(1024 * 1024, this.options.CopyChunkSize);
  this.options.CopySliceSize = Math.max(0, this.options.CopySliceSize);
  this.options.MaxPartNumber = Math.max(1024, Math.min(10000, this.options.MaxPartNumber));
  this.options.Timeout = Math.max(0, this.options.Timeout);
  this.options.EnableReporter = this.options.BeaconReporter || this.options.ClsReporter;
  if (this.options.AppId) {
    console.warn('warning: AppId has been deprecated');
  }
  if (this.options.ForcePathStyle) {
    console.warn('cos-uni-sdk-v5不再支持使用path-style');
  }
  event.init(this);
  task.init(this);
};

base.init(COS, task);
advance.init(COS, task);

COS.util = {
  md5: util.md5,
  xml2json: util.xml2json,
  json2xml: util.json2xml,
  encodeBase64: util.encodeBase64,
};
COS.getAuthorization = util.getAuth;
COS.version = pkg.version;

export default COS;
