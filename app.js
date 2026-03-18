// 导入Koa及核心插件
const Koa = require('koa');
const serve = require('koa-static'); // 托管静态文件
const Router = require('koa-router'); // 处理路由/动态接口

// 初始化Koa实例和路由实例
const app = new Koa();
const router = new Router();
const port = 3000; // 本地访问端口（可改，如8080）

// 核心配置1：托管静态文件（public文件夹里的网页会被Koa托管）
// 访问http://localhost:3000 会自动加载public/index.html
app.use(serve(__dirname + '/public'));

// 核心配置2：编写动态接口（可选，调试动态逻辑用）
// 访问http://localhost:3000/api/info 可获取动态数据
router.get('/api/info', async (ctx) => {
  // ctx.body 是返回给前端的响应数据
  ctx.body = {
    name: '我的Koa网页',
    version: '1.0',
    message: '在Cursor中用Koa部署成功！',
  };
});

// 注册路由插件
app.use(router.routes());
// 允许OPTIONS请求（接口调试必备）
app.use(router.allowedMethods());

// 启动Koa服务
app.listen(port, () => {
  console.log(`✅ Koa服务已启动！本地访问地址：http://localhost:${port}`);
});
