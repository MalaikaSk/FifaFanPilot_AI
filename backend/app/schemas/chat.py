from pydantic import BaseModel


class UserInfo(BaseModel):
    ticketNumber: str
    name: str
    match: str
    stadium: str
    gate: str
    section: str
    row: str
    seat: str


class ChatRequest(BaseModel):
    message: str
    user: UserInfo


class ChatResponse(BaseModel):
    response: str