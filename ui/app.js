(async () => {
  await Kit.init();

  const meEl = document.getElementById('me');
  async function showMe() {
    const s = await Kit.invoke('me');
    if (!s.loggedIn) {
      meEl.textContent = '还没有登录客户端账号：请在客户端主窗口登录后再用会员功能';
      return;
    }
    const plan = s.membership.active ? `会员：${s.membership.planName}` : '非会员';
    meEl.textContent = `已登录：${s.user.displayName}（${plan}${s.offline ? '，离线' : ''}）`;
  }
  Kit.on('license', () => showMe().catch(Kit.handleError));
  await showMe().catch(Kit.handleError);

  document.getElementById('go').addEventListener('click', async () => {
    try {
      const r = await Kit.invoke('hello', { name: document.getElementById('name').value });
      document.getElementById('out').textContent = r.text;
    } catch (err) {
      Kit.handleError(err);   // TOOL_MISSING 会自动弹「一键安装组件」
    }
  });

  await Kit.mountTools(document.getElementById('tools'));   // 声明了 tools 时显示组件状态和安装按钮
  window.__appReady = true;   // 端到端测试等这个标记再操作
})();
