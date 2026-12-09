import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import { initKeycloak } from './auth/AuthService';

const app = createApp(App);

//This is the correct way to initialize Keycloak and mount the app after successful authentication and the this used till now 
// with login-required. This is v13 deploy working till now.

// initKeycloak().then(() => {
//   app.use(router);//   app.mount('#app');
// }).catch(() => {
//   console.error('Authentication failed');
// });

// v14 deploy with the option when there is no authentication.

app.use(router);
router.isReady().then(async () => {
  const isPublic = router.currentRoute.value.meta.requiresAuth === false;
  if (!isPublic) {
    try {
      await initKeycloak();
      app.mount('#app');
    } catch (error) {
      console.error('Authentication failed', error);
    }
  } else {
    app.mount('#app');
  }
});

// createApp(App)
// .use(router)

// .mount('#app')
