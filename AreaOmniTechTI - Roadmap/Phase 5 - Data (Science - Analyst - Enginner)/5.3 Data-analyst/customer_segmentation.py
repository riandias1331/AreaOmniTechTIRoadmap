# import pandas as pd
# from sklearn.cluster import KMeans
# import matplotlib.pyplot as plt

# # Carregar os dados
# data = pd.read_csv('customers.csv')

# # Selecionar features para clustering
# X = data[['Annual Income (k$)', 'Spending Score (1-100)']]

# # Aplicar K-Means
# kmeans = KMeans(n_clusters=3)
# kmeans.fit(X)

# # Adicionar as labels ao dataframe
# data['Cluster'] = kmeans.labels_

# # Plotar os clusters
# plt.scatter(data['Annual Income (k$)'], data['Spending Score (1-100)'], c=data['Cluster'])
# plt.xlabel('Annual Income (k$)')
# plt.ylabel('Spending Score (1-100)')
# plt.title('Segmentação de Clientes')
# plt.show()
