import { ArrowUp } from "./clientCom/muiComp";

interface DishDetail {
  price: number;
  veg_or_non_veg: string;
}

interface Menu {
  restaurant_id: number;
  menu: Record<string, Record<string, DishDetail>>;
}

const MenuList = ({ menu }: { menu: Menu }) => (
  <div className="mx-auto max-w-[1100px] pb-[80px]">
    <div className="py-4 bg-white shadow-lg rounded-4xl">
      <p className="flex justify-center items-center font-bold text-2xl smd:text-3xl lg:text-4xl text-red-400">
        𝓜𝓮𝓷𝓾
      </p>
      <hr className="mx-6 my-2 text-red-400" />

      {Object.entries(menu.menu).map(([category, dishes]) => (
        <details key={category} className="group/outer mx-4 mb-2">
          <summary className="w-full flex justify-between items-center px-4 py-2 rounded-lg bg-red-300 text-white text-xl smd:text-2xl cursor-pointer hover:bg-red-400 group-open/outer:bg-red-400 list-none">
            <span>{category}</span>
            <span className="transition-transform duration-300 group-open/outer:rotate-180">
              <ArrowUp size="large" />
            </span>
          </summary>

          <div className="pl-6">
            {Object.entries(dishes).map(([dishName, detail]) => (
              <details key={dishName} className="group/inner pt-2">
                <summary className="w-full flex justify-between items-center px-4 py-2 rounded-t-lg bg-red-300 text-white text-lg smd:text-xl cursor-pointer hover:bg-red-400 group-open/inner:bg-red-400 list-none">
                  <span>{dishName}</span>
                  <span className="transition-transform duration-300 group-open/inner:rotate-180">
                    <ArrowUp size="large" />
                  </span>
                </summary>

                <div className="px-8 py-2 bg-red-300 rounded-b-lg text-white text-base smd:text-lg">
                  ₹{detail.price} &nbsp;•&nbsp; {detail.veg_or_non_veg}
                </div>
              </details>
            ))}
          </div>
        </details>
      ))}
    </div>
  </div>
);

export default MenuList;
