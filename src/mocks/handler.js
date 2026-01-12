import { http, HttpResponse } from "msw";

export const handlers = [
  http.get(
    "https://jsonplaceholder.typicode.com/users/:userId",
    ({ params }) => {
      const { userId } = params;

      if (userId === "1") {
        return HttpResponse.json({
          id: 1,
          name: "Leanne Graham",
          email: "sincere@april.biz",
        });
      }

      if (userId === "500") {
        return new HttpResponse(null, { status: 500 });
      }

      return HttpResponse.json({
        id: userId,
        name: "Bilal",
        email: "bilal@gmail.com",
      });
    }
  ),
];
