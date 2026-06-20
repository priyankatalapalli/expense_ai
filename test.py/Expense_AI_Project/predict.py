import joblib

model = joblib.load("expense_classifier.pkl")
label_encoder = joblib.load("label_encoder.pkl")

text = ["bought coffee"]

prediction = model.predict(text)

category = label_encoder.inverse_transform(prediction)

print("Predicted Category:", category[0])

