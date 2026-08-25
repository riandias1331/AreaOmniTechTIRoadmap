# 5º Semestre – Superfaculdade AreaTIOmnitech  

🔹 Desenvolvimento Mobile I — Fundamentos (React Native ou Flutter, SQLite, APIs)

> 5º Semestre — Superfaculdade AreaTI

Resumo: módulo introdutório ao desenvolvimento mobile moderno. Cobrirá fundamentos de **React Native** (JavaScript/TypeScript) ou **Flutter** (Dart), persistência local com **SQLite**, integração com **APIs REST** e boas práticas para aplicativos multiplataforma (iOS/Android).

---

## Objetivos do módulo
- Dominar framework mobile (React Native **ou** Flutter).  
- Implementar persistência de dados local (SQLite).  
- Consumir e integrar APIs REST.  
- Construir UI responsiva e nativa.  
- Deploy em App Store / Google Play (fundamentos).

---

## 1. Fundamentos de Mobile

### Características
- **Multiplataforma**: código único → iOS e Android.  
- **Nativo vs Híbrido**: React Native e Flutter compilam para nativo; Ionic usa WebView.  
- **Hot Reload**: recarga rápida durante desenvolvimento.

---

## 2. React Native

### O que é
- Framework JavaScript/TypeScript para build mobile.  
- Mantido por Meta (Facebook).  
- Usa componentes nativos (não WebView).

### Estrutura
```bash
npx react-native init MeuApp
cd MeuApp
npm start
```

### Componentes principais
```javascript
// Imports básicos
import React from 'react';
import { View, Text, Button, ScrollView, FlatList } from 'react-native';

// Componente funcional
export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Olá Mobile!</Text>
      <Button title="Clique" onPress={() => alert('Pressionado!')} />
    </View>
  );
}
```

### Navegação
```bash
npm install @react-navigation/native @react-navigation/bottom-tabs
```

```javascript
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

### Estilo
```javascript
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  texto: { fontSize: 18, color: '#333' }
});
```

---

## 3. Flutter

### O que é
- Framework Dart para build mobile.  
- Mantido por Google.  
- Performance excelente; hot reload rápido.

### Estrutura
```bash
flutter create meu_app
cd meu_app
flutter run
```

### Componentes principais
```dart
import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Olá Mobile')),
        body: const Center(child: Text('Bem-vindo ao Flutter!')),
      ),
    );
  }
}
```

### Stateful Widget
```dart
class Counter extends StatefulWidget {
  const Counter({Key? key}) : super(key: key);

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Contador: $count'),
        ElevatedButton(
          onPressed: () => setState(() => count++),
          child: const Text('Incrementar'),
        ),
      ],
    );
  }
}
```

### Navegação
```dart
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => const DetailsPage()),
);
```

---

## 4. SQLite (Persistência Local)

### React Native
```bash
npm install react-native-sqlite-storage
# ou
npm install @react-native-community/sqlite
```

```javascript
import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
  { name: 'app.db', location: 'default' },
  () => console.log('DB aberta'),
  (error) => console.log('Erro:', error)
);

// Criar tabela
db.transaction((tx) => {
  tx.executeSql(
    'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT);'
  );
});

// Inserir
db.transaction((tx) => {
  tx.executeSql('INSERT INTO users (name) VALUES (?)', ['João']);
});

// Consultar
db.transaction((tx) => {
  tx.executeSql('SELECT * FROM users', [], (_, result) => {
    console.log(result.rows._array);
  });
});
```

### Flutter
```bash
flutter pub add sqflite path
```

```dart
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';

class DatabaseHelper {
  static final DatabaseHelper _instance = DatabaseHelper._internal();
  
  factory DatabaseHelper() => _instance;
  
  DatabaseHelper._internal();
  
  static Database? _database;
  
  Future<Database> get database async {
    _database ??= await _initDB();
    return _database!;
  }
  
  Future<Database> _initDB() async {
    final path = join(await getDatabasesPath(), 'app.db');
    return await openDatabase(
      path,
      version: 1,
      onCreate: (db, version) {
        return db.execute(
          'CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT);',
        );
      },
    );
  }
  
  // Inserir
  Future<void> insertUser(String name) async {
    final db = await database;
    await db.insert('users', {'name': name});
  }
  
  // Consultar
  Future<List<Map>> getUsers() async {
    final db = await database;
    return await db.query('users');
  }
}
```

---

## 5. APIs REST

### Conceitos
- **REST**: Representational State Transfer (GET, POST, PUT, DELETE).  
- **JSON**: formato padrão de troca.  
- **Axios / HTTP Client**: bibliotecas para requisições.

### React Native
```bash
npm install axios
```

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.exemplo.com'
});

// GET
async function fetchUsers() {
  try {
    const response = await api.get('/users');
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

// POST
async function createUser(name) {
  try {
    const response = await api.post('/users', { name });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}
```

### Flutter
```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

Future<List<User>> fetchUsers() async {
  final response = await http.get(
    Uri.parse('https://api.exemplo.com/users'),
  );
  
  if (response.statusCode == 200) {
    final List<dynamic> data = jsonDecode(response.body);
    return data.map((json) => User.fromJson(json)).toList();
  } else {
    throw Exception('Falha ao carregar usuários');
  }
}

Future<void> createUser(String name) async {
  final response = await http.post(
    Uri.parse('https://api.exemplo.com/users'),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({'name': name}),
  );
  
  if (response.statusCode != 201) {
    throw Exception('Falha ao criar usuário');
  }
}

class User {
  final int id;
  final String name;
  
  User({required this.id, required this.name});
  
  factory User.fromJson(Map<String, dynamic> json) {
    return User(id: json['id'], name: json['name']);
  }
}
```

---

## 6. State Management

### React Native
- **Context API** (nativo)
- **Redux** (complexo)
- **Zustand** (simples, moderno)
- **Recoil** (experimental)

Exemplo Context:
```javascript
const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Uso
const { user, setUser } = useContext(UserContext);
```

### Flutter
- **Provider** (recomendado)
- **GetX** (all-in-one)
- **Riverpod** (moderno)
- **BLoC** (escalável)

Exemplo Provider:
```dart
class UserProvider extends ChangeNotifier {
  User? _user;
  
  User? get user => _user;
  
  void setUser(User user) {
    _user = user;
    notifyListeners();
  }
}

// Uso
final userProvider = Provider<UserProvider>((ref) => UserProvider());
// Em widget: final user = context.watch<UserProvider>().user;
```

---

## 7. UI/UX Responsiva

### React Native
- Usar `Dimensions` para tamanho de tela.
- `Flexbox` para layout.
- Testar em múltiplos tamanhos.

```javascript
import { Dimensions, useWindowDimensions } from 'react-native';

const { width, height } = useWindowDimensions();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: width > 600 ? 'row' : 'column'
  }
});
```

### Flutter
- `MediaQuery` para dimensões.
- `LayoutBuilder` para responsividade.
- `SingleChildScrollView` para overflow.

```dart
final size = MediaQuery.of(context).size;
final isLandscape = size.width > size.height;

return Scaffold(
  body: isLandscape
    ? Row(children: [...])
    : Column(children: [...]),
);
```

---

## 8. Testes

### React Native
```bash
npm install --save-dev jest @testing-library/react-native
```

```javascript
import { render, screen } from '@testing-library/react-native';
import App from './App';

test('renderiza texto', () => {
  render(<App />);
  expect(screen.getByText(/Olá/i)).toBeTruthy();
});
```

### Flutter
```dart
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('calcula soma', () {
    expect(2 + 2, 4);
  });
  
  testWidgets('renderiza widget', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Olá'), findsOneWidget);
  });
}
```

---

## 9. Deploy

### React Native (iOS/Android)
- **iOS**: Xcode, TestFlight, App Store.
- **Android**: Android Studio, Firebase App Distribution, Google Play.

Comandos:
```bash
# Android
cd android && ./gradlew bundleRelease

# iOS
cd ios && xcodebuild -configuration Release
```

### Flutter
```bash
flutter build apk    # Android APK
flutter build aab    # Android App Bundle
flutter build ios    # iOS
flutter build macos  # macOS
```

---

## 10. Projeto Integrador (Portfólio)

### Ideias
1. **App de TODO** com SQLite, API externa, autenticação.
2. **App de Clima** consumindo OpenWeatherMap API.
3. **App de E-commerce** com carrinho, persistência local e integração Stripe.
4. **App de Social Network** com push notifications, feed em tempo real.

### Checklist
- ✅ UI responsiva (mobile + tablet).  
- ✅ Persistência local (SQLite).  
- ✅ Integração com API REST.  
- ✅ State management.  
- ✅ Tratamento de erros.  
- ✅ Testes unitários.  
- ✅ Documentação README.  
- ✅ GitHub com bom histórico de commits.

---

## Comparativo: React Native vs Flutter

| Aspecto | React Native | Flutter |
|---|---|---|
| **Linguagem** | JavaScript/TypeScript | Dart |
| **Performance** | Boa | Excelente |
| **Comunidade** | Maior | Crescendo |
| **Curva aprendizado** | Fácil (JS) | Média (Dart novo) |
| **Arquivos gerados** | JS bridge | AOT compiled |
| **Hot Reload** | Sim | Sim (mais rápido) |
| **Bibliotecas** | Muitas | Cada vez mais |

---

## Recomendação
- Escolha **React Native** se domina JavaScript/TypeScript e quer maior ecossistema.  
- Escolha **Flutter** se busca melhor performance e quer aprender Dart.

---

## Recursos úteis
- React Native: [reactnative.dev](https://reactnative.dev)  
- Flutter: [flutter.dev](https://flutter.dev)  
- SQLite React Native: [react-native-sqlite-storage](https://github.com/andpor/react-native-sqlite-storage)  
- SQLite Flutter: [sqflite](https://pub.dev/packages/sqflite)  
- REST APIs: [JSONPlaceholder](https://jsonplaceholder.typicode.com) (teste grátis)

---

**Próximos passos**: escolha um framework, construa 2–3 apps simples, publique no GitHub, e estude para certificações mobile (Google Associate Android Developer, Flutter cert).

Arquivo: `desenvolvimento-mobile-i.md` — localização: faculdade/5-semestre/
