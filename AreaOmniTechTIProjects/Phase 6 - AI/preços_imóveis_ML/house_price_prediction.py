# import pandas as pd
# from sklearn.model_selection import train_test_split
# from sklearn.linear_model import LinearRegression
# from sklearn.metrics import mean_squared_error

# # Carregar os dados
# data = pd.read_csv('housing.csv')

# # Selecionar features e target
# X = data[['total_rooms', 'total_bedrooms', 'median_income']]
# y = data['median_house_value']

# # Dividir os dados em treino e teste
# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# # Treinar o modelo
# model = LinearRegression()
# model.fit(X_train, y_train)

# # Prever no conjunto de teste
# y_pred = model.predict(X_test)

# # Avaliar o modelo
# mse = mean_squared_error(y_test, y_pred)
# print(f'Mean Squared Error: {mse}')
