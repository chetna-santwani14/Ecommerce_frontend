import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import ProductItem from "../components/ProductItem";
import Title from '../components/Title';
import { ShopContext } from "../context/ShopContext";

const Collection = () => {
  const { products,searchText,showSearch} = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");

  const toggleCategory = (e) => {
    const value = e.target.value;
    if (category.includes(value)) {
      setCategory(prev => prev.filter(item => item !== value));
    } else {
      setCategory(prev => [...prev, value]);
    }
  };

  const toggleSubcategory = (e) => {
    const value = e.target.value;
    console.log(value);
    
    if (subCategory.includes(value)) {
      setSubCategory(prev => prev.filter(item => item !== value));
    } else {
      setSubCategory(prev => [...prev, value]);
    }
  };

  const sortProducts = (productsToSort) => {
    if (sortType === "High-low") {
      return [...productsToSort].sort((a, b) => b.price - a.price);
    }
    if (sortType === "Low-high") {
      return [...productsToSort].sort((a, b) => a.price - b.price);
    }
    // "relevant" or default
    return productsToSort;
  };

  // Apply filter
  const applyFilter = () => {
    let productCopy=products.slice()
    if (searchText && showSearch)
    {
      productCopy=productCopy.filter(item=>item.name.toLowerCase().includes(searchText.toLowerCase()))
    }
    if (category.length > 0) {
      productCopy = productCopy.filter(item => category.includes(item.category));
    }
    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item => subCategory.includes(item.subCategory));
    }
    
    productCopy = sortProducts(productCopy);
    setFilterProducts(productCopy);
  };

  
  useEffect(() => {
    applyFilter();
  }, [category, subCategory,sortType,searchText,showSearch,products]);

  
  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="text-xl my-2 flex items-center font-medium cursor-pointer gap-2"
        >
          FILTERS
          <img
            src={assets.dropdown_icon}
            className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
            alt=""
          />
        </p>
        {/* Category filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="text-sm font-medium">CATEGORIES</p>
          <div className="my-2 flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input type="checkbox" value={"Men"} className="w-3" onChange={toggleCategory} /> Men
            </p>
            <p className="flex gap-2">
              <input type="checkbox" value={"Women"} className="w-3" onChange={toggleCategory} /> Women
            </p>
            <p className="flex gap-2">
              <input type="checkbox" value={"Kids"} className="w-3" onChange={toggleCategory} /> Kids
            </p>
          </div>
        </div>
        {/* Type filter */}
        <div className={`border border-gray-300 py-3 mt-6 pl-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="text-sm font-medium">TYPE</p>
          <div className="my-2 flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input type="checkbox" value={'Topwear'} onChange={toggleSubcategory} /> TopWear
            </p>
            <p className="flex gap-2">
              <input type="checkbox" value={'Bottomwear'} onChange={toggleSubcategory} /> BottomWear
            </p>
            <p className="flex gap-2">
              <input type="checkbox" value={'Winterwear'} onChange={toggleSubcategory} /> WinterWear
            </p>
          </div>
        </div>
      </div>
      {/* Right side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={' ALL '} text2={" COLLECTIONS "} />
          {/* Filter to sort the product */}
          <select
            className="border-2 border-gray-300 text-sm px-2"
            value={sortType}
            onChange={e => setSortType(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="Low-high">Sort by: Low to High</option>
            <option value="High-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* map the products */}
        {/* Fix: grid class typo */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
          {filterProducts.map((item, index) => (
            <ProductItem key={index} id={item._id} image={item.image} price={item.price} name={item.name} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
