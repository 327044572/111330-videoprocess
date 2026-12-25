'use strict';

const { createApp } = require('./kit/main/app');

module.exports = createApp({
  title: '视频处理工具',
  page: 'ui/index.html',
  width: 960,
  height: 640,
  tools: [],                       // 用到组件就写上，如 ['ffmpeg']（docs/ai/standalone-plugin.md 第 8 节）
  setup(app) {
    app.handle('hello', async (payload) => ({ text: `你好，${(payload && payload.name) || '朋友'}` }));

    // 账号互通：客户端登录用户与会员（需要 membership:read）
    app.handle('me', async () => {
      if (!app.ctx.host.supports('membership:read')) return { loggedIn: false };
      return app.ctx.host.license.session();
    });
    if (app.ctx.host.supports('membership:read') && app.ctx.host.supports('events:subscribe')) {
      const off = app.ctx.host.on('license:changed', (event) => app.emit('license', event));
      app.onDispose(off);
    }
  }
});
