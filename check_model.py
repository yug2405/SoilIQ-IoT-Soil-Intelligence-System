import pickle

with open("model.pkl", "rb") as f:
    model = pickle.load(f)

print("Model Type:", type(model))

if hasattr(model, "classes_"):
    print("Classes:", model.classes_)
else:
    print("No classes_ attribute found")