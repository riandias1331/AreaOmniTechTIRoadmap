import tensorflow as tf
from tensorflow.keras import layers

model = tf.keras.Sequential([
    layers.Dense(16, activation='relu', input_shape=(4,)),
    layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse')
print(model.summary())
