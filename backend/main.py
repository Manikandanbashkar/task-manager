from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.database import engine, Base
from models.task import Task
from models.user import User
from routes.task import router as task_router
from routes.user import router as user_router
app=FastAPI(
    title = "Task Manager API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # All origins allow pannum
    allow_credentials=True,
    allow_methods=["*"],  # GET, POST, DELETE eallame allow pannum
    allow_headers=["*"],
)

app.include_router(task_router)
app.include_router(user_router)
Base.metadata.create_all(bind=engine)
@app.get("/")
def root():
    return {"message": "Task Manager API is Running"}