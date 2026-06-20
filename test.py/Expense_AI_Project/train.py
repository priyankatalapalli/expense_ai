import pandas as pd

# Loading the dataset
df = pd.read_excel(r"C:\Priyanka LLM\indian_household_daily_expenses_10000_chocolate_cakes.xlsx")

# print(df.columns.tolist())
# print("\nTotal Rows:", len(df))

# Importing libraries
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from xgboost import XGBClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score
import joblib


# Description column
X = df["description of expense"]
df["description of expense"] = (
    df["description of expense"]
    .str.lower()
    .str.strip()
)
# print(df["description of expense"].head())


# Category column
y= df["category"]
# print(df["category"].head())


# [Label Encoding] 

# Converting category names into numbers
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)

# Adding the results as a new column in DataFrame  
df["Category_Encoded"] = y_encoded

# Printing the encoded column side-by-side
# print(df[["category", "Category_Encoded"]].head())

# print(label_encoder.classes_)


# Splitting the dataset into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)


# print(f"Total rows in original dataset: {len(X)}")
# print(f"Rows in X_train (Features):     {X_train.shape}")
# print(f"Rows in X_test (Features):      {X_test.shape}")
# print(f"Rows in y_train (Labels):        {y_train.shape}")
# print(f"Rows in y_test (Labels):         {y_test.shape}")

# print("\n--- X_train Sample ---")
# print(X_train.head(3))

# print("\n--- y_train Sample ---")
# print(y_train[:3])


# Pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=5000, ngram_range=(1,2))),
    ("xgb", XGBClassifier(
        n_estimators=500,
        max_depth=6,
        learning_rate=0.1,
        random_state=42
    ))
])

# print(model)

# print(model.named_steps['xgb'])
# print(model.named_steps['tfidf'])


# Training the model
model.fit(X_train, y_train)


# Testing the model
predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)
print(f"Accuracy: {accuracy:.2%}")

# Saving model
joblib.dump(model, "expense_classifier.pkl")
joblib.dump(label_encoder, "label_encoder.pkl")

print("Model saved successfully!")
