import uvicorn

from typing import Union
import starlette.status as status
from starlette.status import HTTP_302_FOUND, HTTP_303_SEE_OTHER

from fastapi import FastAPI, Query, Path, Form, Request, File, UploadFile
from starlette.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates


class Site(BaseModel):
	name: Union[str, None] = "Unamed Site"
	description: Union[str, None] = None
	img_path: Union[str, None] = None
	site_id: int


sites = {
 0: {
  "name": "Ballcom Library",
  "description": "The source of all balls",
  "img_path": None,
  "site_id": 0
 },
 1: {
  "name": "Ballcom",
  "description": "All the balls you need",
  "img_path": None,
  "site_id": 1
 }
}

app = FastAPI()

templates = Jinja2Templates(directory="Templates")


@app.get("/")
async def Root():
	return RedirectResponse('/Library', status_code=status.HTTP_302_FOUND)


@app.get("/Library", response_class=HTMLResponse)
async def Library(*,
                  request: Request,
                  page: Union[int, None] = None,
                  id: str = "0"):
	print(page)
	return templates.TemplateResponse("test.html", {
	 "request": request,
	 "id": id,
	 "page": page
	})


@app.get("/access_site/{site_id}")
async def access_site(site_id: int = 0):
	return {"message": sites[site_id]}


@app.post("/post_site")
async def post_site(site: Site):
	print(type(site))
	print(site.name)
	##item_dict = item.dict()
	##sites.(site.site_id) = site
	##print(sites)
	return site


if __name__ == '__main__':
	uvicorn.run(app)
