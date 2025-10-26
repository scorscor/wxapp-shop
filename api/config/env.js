// 环境配置
const ENV = {
  DEV: {
    BASE_URL: 'http://127.0.0.1:8080'
  },
  TEST: {
    BASE_URL: 'http://test-api.example.com'
  },
  PROD: {
    BASE_URL: 'https://api.example.com'
  }
};

// 当前环境
const CURRENT_ENV = 'DEV'; // 可选值：DEV, TEST, PROD

// 导出当前环境的配置
module.exports = {
  ENV,
  CURRENT_ENV,
  BASE_URL: ENV[CURRENT_ENV].BASE_URL
}; 