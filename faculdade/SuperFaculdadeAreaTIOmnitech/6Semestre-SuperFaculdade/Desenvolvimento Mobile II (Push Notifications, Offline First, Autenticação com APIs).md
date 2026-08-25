# 6º Semestre – Superfaculdade AreaTIOmnitech  

🔹 Desenvolvimento Mobile II
Push Notifications, Offline First, Autenticação

1. Push Notifications
- Firebase Cloud Messaging (FCM)
- Expo Notifications
- OneSignal

2. Offline First
- SQLite + React Native / sqflite (Flutter)
- Redux Persist / Hive

3. Autenticação Moderna
- Firebase Auth
- Auth0
- JWT + Refresh Token

4. Projeto Prático OBRIGATÓRIO
App de Tarefas Offline com login, push e sync automático

5. Dica de Entrevista
Como lida com usuário sem internet?
Resposta: Offline First + SQLite + fila de sync
→ Contratado na hora

# Desenvolvimento Mobile II — Push Notifications, Offline First, Autenticação

> 6º Semestre — Superfaculdade AreaTI

Resumo: módulo avançado de desenvolvimento mobile focado em **push notifications**, **arquitetura offline-first**, **autenticação moderna** e **sincronização de dados**. Prepara para vagas de **Mobile Engineer Pleno** e projetos em produção com alta disponibilidade.

---

## Objetivos do módulo
- Implementar push notifications (FCM, Expo, OneSignal).  
- Arquitetar apps offline-first com SQLite/Hive.  
- Integrar autenticação moderna (Firebase, Auth0, JWT).  
- Sincronizar dados em background.  
- Lidar com conectividade intermitente.

---

## 1. Push Notifications

### Firebase Cloud Messaging (FCM)

#### Setup (React Native)

```bash
npm install @react-native-firebase/app @react-native-firebase/messaging
# ou
expo install expo-notifications
```

#### Implementação React Native

```javascript
import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';

export function setupFCM() {
  // Pedir permissão
  messaging()
    .requestPermission()
    .then((authStatus) => {
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      if (enabled) console.log('Permissão concedida');
    });

  // Listener para notificação em foreground
  messaging().onMessage(async (remoteMessage) => {
    console.log('Notificação recebida:', remoteMessage.notification);
    // Mostrar notificação customizada
  });

  // Listener para quando app clica na notificação
  messaging().onNotificationOpenedApp((remoteMessage) => {
    console.log('App abriu de notificação:', remoteMessage);
    // Navegar para tela específica
  });

  // Obter token para enviar notificações
  messaging()
    .getToken()
    .then((token) => {
      console.log('Token FCM:', token);
      // Enviar token para backend salvar
    });

  // Atualizar token quando mudar
  return messaging().onTokenRefresh((token) => {
    console.log('Token renovado:', token);
    // Atualizar no backend
  });
}

// Usar no App.tsx
useEffect(() => {
  const unsubscribe = setupFCM();
  return unsubscribe;
}, []);
```

#### Setup Flutter

```dart
import 'package:firebase_messaging/firebase_messaging.dart';

class FCMService {
  final FirebaseMessaging _messaging = FirebaseMessaging.instance;

  Future<void> init() async {
    // Pedir permissão
    NotificationSettings settings = await _messaging.requestPermission();
    print('Permissão: ${settings.authorizationStatus}');

    // Token
    String? token = await _messaging.getToken();
    print('Token FCM: $token');

    // Listener foreground
    FirebaseMessaging.onMessage.listen((RemoteMessage message) {
      print('Notificação: ${message.notification?.title}');
    });

    // Listener background
    FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
      print('Abrir notificação: ${message.data}');
    });

    // Token refresh
    _messaging.onTokenRefresh.listen((newToken) {
      print('Token renovado: $newToken');
    });
  }
}

// main.dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  await FCMService().init();
  runApp(const MyApp());
}
```

### Expo Notifications

```bash
expo install expo-notifications expo-device
```

```javascript
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

// Configurar comportamento
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Pedir permissão
async function registerForPushNotifications() {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Falha ao obter permissão de notificação');
      return;
    }
    const token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log('Token Expo:', token);
  }
}

// Enviar notificação local (teste)
async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Teste',
      body: 'Notificação de teste',
      data: { taskId: '123' },
    },
    trigger: { seconds: 2 },
  });
}

useEffect(() => {
  registerForPushNotifications();

  // Listener quando notificação é recebida
  const subscription = Notifications.addNotificationReceivedListener((notification) => {
    console.log('Recebida:', notification);
  });

  // Listener quando clica na notificação
  const responseSubscription = Notifications.addNotificationResponseReceivedListener((response) => {
    console.log('Clicou:', response.notification.request.content.data);
    // Navegar baseado em data
  });

  return () => {
    subscription.remove();
    responseSubscription.remove();
  };
}, []);
```

### OneSignal

```bash
npm install onesignal-react-native
```

```javascript
import OneSignal from 'onesignal-react-native';

OneSignal.initialize('YOUR_ONESIGNAL_ID');
OneSignal.setAppId('YOUR_APP_ID');

OneSignal.promptForPushNotificationsWithUserResponse();

// Listener
OneSignal.setNotificationOpenedHandler((notification) => {
  console.log('Notificação aberta:', notification.notification.body);
});

// Enviar notificação (server-side é melhor)
await OneSignal.sendTag('user_id', userId);
```

---

## 2. Offline First

### Conceito
- App funciona **sem internet**.  
- Dados armazenados localmente (SQLite/Hive).  
- Sync automático quando conecta.  
- Conflitos resolvidos intelligentemente.

### Arquitetura Offline-First

```
┌─────────────────┐
│   UI (React)    │
└────────┬────────┘
         │
┌────────v──────────┐
│  State Manager    │  (Redux, Provider, Zustand)
│  (com persist)    │
└────────┬──────────┘
         │
┌────────v──────────────┐
│  Local Database        │  (SQLite, Hive)
│  (cache + fila sync)   │
└────────┬───────────────┘
         │
┌────────v──────────────┐
│  Sync Engine          │  (diff + merge)
│  (background worker)  │
└────────┬───────────────┘
         │
┌────────v──────────────┐
│  API Server           │  (apenas quando online)
└───────────────────────┘
```

### React Native com Redux Persist

```bash
npm install redux redux-react redux-persist redux-thunk
```

```javascript
// store.js
import { createStore, applyMiddleware } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import thunk from 'redux-thunk';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['tasks', 'user'], // o que persistir
};

const rootReducer = combineReducers({
  tasks: tasksReducer,
  user: userReducer,
  sync: syncReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(
  persistedReducer,
  applyMiddleware(thunk)
);

export const persistor = persistStore(store);
```

```javascript
// actions/taskActions.js
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';

export const addTask = (title) => async (dispatch, getState) => {
  const taskId = Date.now().toString();
  const task = {
    id: taskId,
    title,
    completed: false,
    createdAt: new Date(),
    synced: false, // marcar como não sincronizado
  };

  // Adicionar localmente (sempre)
  dispatch({
    type: 'ADD_TASK',
    payload: task,
  });

  // Tentar sincronizar
  const { isConnected } = await NetInfo.fetch();
  if (isConnected) {
    try {
      await axios.post('/api/tasks', task);
      dispatch({ type: 'TASK_SYNCED', payload: taskId });
    } catch (error) {
      console.error('Erro ao sincronizar:', error);
      // Task permanece com synced: false
    }
  }
};

// Sync automático quando conecta
export const syncPendingTasks = () => async (dispatch, getState) => {
  const { tasks } = getState();
  const pendingTasks = tasks.filter((t) => !t.synced);

  for (const task of pendingTasks) {
    try {
      await axios.post('/api/tasks', task);
      dispatch({ type: 'TASK_SYNCED', payload: task.id });
    } catch (error) {
      console.error('Falha ao sincronizar:', task.id);
    }
  }
};
```

```javascript
// App.tsx
import NetInfo from '@react-native-community/netinfo';
import { useDispatch } from 'react-redux';
import { syncPendingTasks } from './actions/taskActions';

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Verificar conectividade
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) {
        console.log('Online — sincronizando...');
        dispatch(syncPendingTasks());
      } else {
        console.log('Offline — modo local');
      }
    });

    return unsubscribe;
  }, []);

  return <PersistGate loading={null} persistor={persistor}>{/* app */}</PersistGate>;
}
```

### Flutter com Hive

```bash
flutter pub add hive hive_flutter
flutter pub add dev:hive_generator build_runner
```

```dart
// models/task.dart
import 'package:hive/hive.dart';

part 'task.g.dart';

@HiveType(typeId: 0)
class Task extends HiveObject {
  @HiveField(0)
  late String id;

  @HiveField(1)
  late String title;

  @HiveField(2)
  late bool completed;

  @HiveField(3)
  late bool synced;

  @HiveField(4)
  late DateTime createdAt;
}

// Gerar
// flutter pub run build_runner build
```

```dart
// services/task_service.dart
import 'package:hive_flutter/hive_flutter.dart';

class TaskService {
  late Box<Task> _taskBox;

  Future<void> init() async {
    await Hive.initFlutter();
    Hive.registerAdapter(TaskAdapter());
    _taskBox = await Hive.openBox<Task>('tasks');
  }

  void addTask(Task task) {
    _taskBox.put(task.id, task);
  }

  List<Task> getTasks() {
    return _taskBox.values.toList();
  }

  List<Task> getPendingSync() {
    return _taskBox.values.where((t) => !t.synced).toList();
  }

  void markSynced(String id) {
    final task = _taskBox.get(id);
    if (task != null) {
      task.synced = true;
      task.save();
    }
  }
}
```

```dart
// sync_service.dart
import 'package:connectivity_plus/connectivity_plus.dart';

class SyncService {
  final TaskService _taskService;
  final ApiService _apiService;

  SyncService(this._taskService, this._apiService);

  Future<void> init() async {
    Connectivity().onConnectivityChanged.listen((result) async {
      if (result != ConnectivityResult.none) {
        print('Online — sincronizando...');
        await syncPendingTasks();
      } else {
        print('Offline — modo local');
      }
    });
  }

  Future<void> syncPendingTasks() async {
    final pending = _taskService.getPendingSync();

    for (var task in pending) {
      try {
        await _apiService.createTask(task);
        _taskService.markSynced(task.id);
      } catch (e) {
        print('Erro ao sincronizar: $e');
      }
    }
  }
}
```

---

## 3. Autenticação Moderna

### Firebase Auth

#### React Native

```bash
npm install @react-native-firebase/auth
```

```javascript
import auth from '@react-native-firebase/auth';

// Sign Up
async function signUp(email, password) {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    console.log('Usuário criado:', userCredential.user.uid);
    return userCredential.user;
  } catch (error) {
    console.error('Erro:', error.message);
  }
}

// Sign In
async function signIn(email, password) {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    console.error('Erro:', error.message);
  }
}

// Sign Out
async function signOut() {
  await auth().signOut();
}

// Listen to auth state
useEffect(() => {
  const unsubscribe = auth().onAuthStateChanged((user) => {
    if (user) {
      console.log('Autenticado:', user.email);
      dispatch({ type: 'SET_USER', payload: user });
    } else {
      console.log('Não autenticado');
      dispatch({ type: 'CLEAR_USER' });
    }
  });
  return unsubscribe;
}, []);
```

#### Flutter

```dart
import 'package:firebase_auth/firebase_auth.dart';

class AuthService {
  final FirebaseAuth _auth = FirebaseAuth.instance;

  Future<UserCredential?> signUp(String email, String password) async {
    try {
      return await _auth.createUserWithEmailAndPassword(
        email: email,
        password: password,
      );
    } catch (e) {
      print('Erro: $e');
      return null;
    }
  }

  Future<UserCredential?> signIn(String email, String password) async {
    try {
      return await _auth.signInWithEmailAndPassword(
        email: email,
        password: password,
      );
    } catch (e) {
      print('Erro: $e');
      return null;
    }
  }

  Future<void> signOut() async {
    await _auth.signOut();
  }

  Stream<User?> authStateChanges() {
    return _auth.authStateChanges();
  }
}
```

### JWT + Refresh Token

```javascript
// auth service
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = axios.create({
  baseURL: 'https://api.example.com',
});

export async function login(email, password) {
  const response = await API.post('/auth/login', { email, password });
  const { accessToken, refreshToken } = response.data;

  // Guardar tokens
  await AsyncStorage.setItem('accessToken', accessToken);
  await AsyncStorage.setItem('refreshToken', refreshToken);

  return response.data;
}

// Interceptor para renovar token
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        const response = await API.post('/auth/refresh', { refreshToken });
        const { accessToken } = response.data;

        await AsyncStorage.setItem('accessToken', accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return API(originalRequest);
      } catch (refreshError) {
        // Logout
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('refreshToken');
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Adicionar token a cada requisição
API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Auth0

```bash
npm install react-native-auth0
```

```javascript
import Auth0 from 'react-native-auth0';

const auth0 = new Auth0({
  domain: 'seu-dominio.auth0.com',
  clientId: 'seu-client-id',
  clientSecret: 'seu-client-secret',
});

async function login() {
  try {
    const credentials = await auth0.webAuth.authorize({
      scope: 'openid profile email',
      audience: 'https://api.example.com',
    });
    await AsyncStorage.setItem('credentials', JSON.stringify(credentials));
    return credentials;
  } catch (error) {
    console.error('Erro:', error);
  }
}

async function logout() {
  try {
    await auth0.webAuth.clearSession();
    await AsyncStorage.removeItem('credentials');
  } catch (error) {
    console.error('Erro:', error);
  }
}
```

---

## 4. Sincronização em Background

### React Native Background Task

```bash
npm install react-native-background-task
```

```javascript
import BackgroundTask from 'react-native-background-task';

BackgroundTask.define(async () => {
  console.log('Task rodando em background');

  // Verificar conectividade
  const { isConnected } = await NetInfo.fetch();
  if (isConnected) {
    // Sincronizar dados
    const pendingTasks = await getPendingTasks();
    for (const task of pendingTasks) {
      await syncTask(task);
    }
  }
});

// Agendar
BackgroundTask.schedule({
  period: 900, // 15 minutos
});
```

### Flutter com WorkManager

```bash
flutter pub add workmanager
```

```dart
import 'package:workmanager/workmanager.dart';

void callbackDispatcher() {
  Workmanager().executeTask((task, inputData) async {
    print('Task background: $task');

    final connectivity = await Connectivity().checkConnectivity();
    if (connectivity != ConnectivityResult.none) {
      // Sincronizar
      await syncPendingTasks();
    }

    return Future.value(true);
  });
}

void main() {
  Workmanager().initialize(
    callbackDispatcher,
    isInDebugMode: true,
  );

  Workmanager().registerPeriodicTask(
    'sync_task',
    'syncTasks',
    frequency: Duration(minutes: 15),
  );

  runApp(const MyApp());
}
```

---

## 5. Projeto Prático OBRIGATÓRIO

### App de Tarefas Offline com Login e Sync

**Requisitos**:
1. ✅ Login/Sign Up (Firebase ou Auth0).  
2. ✅ CRUD de tarefas offline (SQLite/Hive).  
3. ✅ Fila de sincronização automática.  
4. ✅ Push notification ao receber tarefa.  
5. ✅ Conflict resolution (última escrita vence).  
6. ✅ Indicador de sync status.

**Estrutura**:
```
app/
├── lib/ (Flutter) ou src/ (React Native)
│   ├── screens/
│   │   ├── login_screen.dart
│   │   ├── tasks_screen.dart
│   │   └── task_detail_screen.dart
│   ├── services/
│   │   ├── auth_service.dart
│   │   ├── task_service.dart
│   │   ├── sync_service.dart
│   │   └── notification_service.dart
│   ├── models/
│   │   └── task.dart
│   └── main.dart
├── pubspec.yaml / package.json
└── README.md (com screenshots)
```

**Features**:
- Autenticação persistente.  
- Modo offline completo.  
- Badge com número de tarefas não sincronizadas.  
- Drawer com informações de user.  
- Tema dark/light.  
- Testes (unitários + widget).

---

## 6. Dica de Entrevista

**Pergunta**: "Como você lida com um usuário sem internet?"

**Resposta matadora**:
```
"Implemento arquitetura Offline-First:

1. Armazeno dados localmente com SQLite (Flutter) ou AsyncStorage (React Native)
2. Marcam como 'não sincronizado' ações offline
3. Quando conexão retorna, sincronizo via background task/worker
4. Resolvo conflitos com timestamp (última escrita vence)
5. Mantenho fila de requisições para retry

Exemplo: usuário cria tarefa offline → marcada como synced: false → 
volta online → background job sincroniza → marca como synced: true"
```

**Por que isso impacta**:
- Experiência fluida (app não trava sem internet).  
- Menos perda de dados.  
- Melhor retention (usuário não sai do app).  

---

## 7. Padrões importantes

### Conflitos de Merge
```
Servidor: v2 (timestamp: 1000)
Local:    v3 (timestamp: 2000)

Resolver: v3 vence (timestamp mais recente)
```

### Retry com Backoff
```javascript
async function syncWithRetry(task, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await api.post('/tasks', task);
      return true;
    } catch (error) {
      const delay = Math.pow(2, i) * 1000; // 1s, 2s, 4s
      await sleep(delay);
    }
  }
  return false; // falha final
}
```

### Status de Conectividade
```javascript
OFFLINE → ONLINE (sync) → CONNECTED (aguardando)
   ↓
(user faz ação) → ADD_PENDING → (reconecta) → SYNCING → SYNCED
```

---

## 8. Ferramentas úteis
- **Firebase**: auth, messaging, realtime sync.  
- **Auth0**: OAuth2, SAML, social login.  
- **Redux Persist**: persist state em AsyncStorage.  
- **Hive**: NoSQL rápido em Flutter.  
- **Connectivity Plus**: detectar mudanças de rede.  
- **WorkManager**: background tasks iOS/Android.  
- **Sentry**: error tracking.

---

## Recursos úteis
- Firebase: [firebase.google.com](https://firebase.google.com)  
- Auth0: [auth0.com](https://auth0.com)  
- Redux Persist: [github.com/rt2zz/redux-persist](https://github.com/rt2zz/redux-persist)  
- Hive: [hivedb.dev](https://hivedb.dev)  
- Offline-First Guide: [offlinefirst.org](https://offlinefirst.org)

---

**Próximos passos**:
1. Domine offline-first com um projeto simples.  
2. Implemente autenticação robusta.  
3. Adicione push notifications.  
4. Publique app em Play Store / App Store.  
5. Estude para certificação **Google Associate Android Developer**.

---

Arquivo: `desenvolvimento-mobile-ii.md` — localização: faculdade/6-semestre/
