from pydantic import BaseModel, Field


class QuestionRequest(BaseModel):
    question: str = Field(..., min_length=2)
    top_k: int = Field(default=4, ge=1, le=8)


class YoutubeRequest(BaseModel):
    url: str = Field(..., min_length=8)


class SourceSnippet(BaseModel):
    source: str
    chunk_id: int
    score: float
    text: str


class AnswerResponse(BaseModel):
    answer: str
    sources: list[SourceSnippet]


class UploadResponse(BaseModel):
    message: str
    filename: str
    chunks_added: int


class SummaryResponse(BaseModel):
    summary: str
    key_points: list[str]


class QuizQuestion(BaseModel):
    question: str
    options: list[str]
    answer: str


class QuizResponse(BaseModel):
    questions: list[QuizQuestion]
