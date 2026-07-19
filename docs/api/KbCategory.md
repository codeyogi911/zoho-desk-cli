# KbCategory

Source: [`v1.0/KbCategory.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/KbCategory.json) @ `master`

### GET `/api/v1/kbCategory/{categoryId}/repositionArticles`

**Get articles for manual sorting**

This API lists the positions of help articles to enable manual sorting. Only leaf categories that have a maximum of 1000 articles can be repositioned.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | To get individual category details |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/kbCategory/{categoryId}/repositionArticles`

**Update article position**

This API helps you manually sort articles in your knowledge base. Only leaf categories that have a maximum of 1000 articles can be repositioned.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `categoryId` | path | **yes** | To get individual category details |
| _(1 cross-file ref not inlined)_ | | | |

