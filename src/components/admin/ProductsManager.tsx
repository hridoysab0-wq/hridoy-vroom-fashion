import React, { useState } from 'react';
import { Product } from '../../types';
import { Plus, Trash2, Edit2, X, Check, Save, RotateCcw, Info } from 'lucide-react';

interface ProductsManagerProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  subPage: 'list' | 'add' | 'edit' | 'delete';
}

export const ProductsManager: React.FC<ProductsManagerProps> = ({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  subPage
}) => {
  // Banner State
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const showBanner = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 5000);
  };

  // Local form states
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState<'T-Shirts' | 'Shirts' | 'Pants'>('T-Shirts');
  const [pImage, setPImage] = useState('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=450');
  const [pRegularPrice, setPRegularPrice] = useState(1500);
  const [pDiscountPrice, setPDiscountPrice] = useState(1200);
  const [pCostPrice, setPCostPrice] = useState(480);
  const [pDescription, setPDescription] = useState('Premium Drop shoulder heavy weights Dhaka tailoring.');
  const [pStock, setPStock] = useState(30);
  const [pSizes, setPSizes] = useState<string[]>(['M', 'L', 'XL']);
  
  // Selection state for edit view selector
  const [selectedProductToEdit, setSelectedProductToEdit] = useState<Product | null>(null);

  const availableSizes = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'];

  const toggleSizeSelection = (sz: string) => {
    if (pSizes.includes(sz)) {
      setPSizes(pSizes.filter(s => s !== sz));
    } else {
      setPSizes([...pSizes, sz]);
    }
  };

  const handleAddNewProductSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pName || !pImage || !pDescription) {
      alert('Required descriptive fields cannot be empty.');
      return;
    }

    onAddProduct({
      name: pName,
      category: pCategory,
      image: pImage,
      regularPrice: Number(pRegularPrice),
      discountPrice: Number(pDiscountPrice),
      costPrice: Number(pCostPrice),
      description: pDescription,
      stock: Number(pStock),
      sizes: pSizes,
      colors: [{ name: 'Pitch Black', hex: '#111111' }, { name: 'Pure White', hex: '#ffffff' }],
      rating: 4.8,
      reviewsCount: 0
    });

    // Reset Form
    setPName('');
    setPSizes(['M', 'L', 'XL']);
    showBanner('Product Added Successfully');
  };

  const handleEditSelectProduct = (prod: Product) => {
    setSelectedProductToEdit(prod);
    setPName(prod.name);
    setPCategory(prod.category);
    setPImage(prod.image);
    setPRegularPrice(prod.regularPrice);
    setPDiscountPrice(prod.discountPrice);
    setPCostPrice(prod.costPrice || Math.floor(prod.discountPrice * 0.4));
    setPDescription(prod.description);
    setPStock(prod.stock);
    setPSizes(prod.sizes);
    showBanner(`Style ${prod.name} selected. Ready to edit.`);
  };

  const handleEditProductSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedProductToEdit || !pName) return;

    onEditProduct({
      ...selectedProductToEdit,
      name: pName,
      category: pCategory,
      image: pImage,
      regularPrice: Number(pRegularPrice),
      discountPrice: Number(pDiscountPrice),
      costPrice: Number(pCostPrice),
      description: pDescription,
      stock: Number(pStock),
      sizes: pSizes
    });

    setSelectedProductToEdit(null);
    setPName('');
    showBanner('Product Updated Successfully');
  };

  // --- Unified Form Actions (Save, Update, Confirm, Reset) ---

  const handleSaveAction = () => {
    if (subPage === 'add') {
      handleAddNewProductSubmit();
    } else if (subPage === 'edit') {
      handleEditProductSubmit();
    } else {
      showBanner('Settings Saved Successfully');
    }
  };

  const handleUpdateAction = () => {
    if (subPage === 'edit' && selectedProductToEdit) {
      handleEditProductSubmit();
    } else {
      showBanner('Workspace credentials updated temporarily.');
    }
  };

  const handleConfirmAction = () => {
    handleSaveAction();
  };

  const handleResetAction = () => {
    setPName('');
    setPRegularPrice(1500);
    setPDiscountPrice(1200);
    setPCostPrice(480);
    setPDescription('Premium Drop shoulder heavy weights Dhaka tailoring.');
    setPStock(30);
    setPSizes(['M', 'L', 'XL']);
    setSelectedProductToEdit(null);
    showBanner('Form fields reset completed.');
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Visual Toast Banner */}
      {successBanner && (
        <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 p-4 rounded-xl text-xs font-bold font-mono flex items-center justify-between" id="product-success-alert-badge">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span>✨ {successBanner}</span>
          </div>
          <button 
            onClick={() => setSuccessBanner(null)} 
            className="text-zinc-500 hover:text-white uppercase text-[9px] font-mono tracking-widest px-2"
          >
            DISMISS
          </button>
        </div>
      )}

      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="products-manager-header">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            {subPage === 'list' && '📦 Apparel Catalog Directory'}
            {subPage === 'add' && '➕ Publish Premium Style Entry'}
            {subPage === 'edit' && '✏️ Catalog Apparel Editor'}
            {subPage === 'delete' && '🗑️ Void Apparel SKUs'}
          </h2>
          <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono mt-0.5">
            {subPage === 'list' && 'Review active styles cataloged on the storefront'}
            {subPage === 'add' && 'Publish custom-finished drop shoulder denim, pants, or hoodies'}
            {subPage === 'edit' && 'Modify pricing formulas, descriptions, sizes, or stock thresholds'}
            {subPage === 'delete' && 'Purge styles or discontinue items from database node'}
          </p>
        </div>
      </div>

      {/* 1. Apparel List (Default Catalog) */}
      {subPage === 'list' && (
        <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-lg" id="apparel-catalog-container">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-black/80 font-mono text-zinc-500 text-[10px] border-b border-zinc-900 uppercase">
                  <th className="p-4">Apparel Style Info</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Cost Price</th>
                  <th className="p-4">Regular Price</th>
                  <th className="p-4">Discount Price</th>
                  <th className="p-4">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 font-sans">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-zinc-900/30 transition">
                    <td className="p-4 flex items-center space-x-3">
                      <img src={p.image} alt={p.name} className="w-8 h-10 object-cover rounded bg-zinc-800" />
                      <div>
                        <span className="font-extrabold text-white block text-xs">{p.name}</span>
                        <span className="text-[9px] font-mono text-[#D4AF37] uppercase">{p.id}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-zinc-400">{p.category}</td>
                    <td className="p-4 font-bold text-zinc-400 font-mono">৳{(p.costPrice || Math.floor(p.discountPrice * 0.4)).toLocaleString()}</td>
                    <td className="p-4 font-mono text-zinc-550 line-through">৳{p.regularPrice.toLocaleString()}</td>
                    <td className="p-4 font-bold text-[#D4AF37] font-mono">৳{p.discountPrice.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                        p.stock === 0 
                          ? 'bg-red-500/10 text-red-500 border border-red-500/10' 
                          : p.stock <= 10 
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' 
                            : 'bg-green-500/10 text-green-500'
                      }`}>
                        {p.stock} units
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Add Product Entry form */}
      {subPage === 'add' && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl shadow-lg max-w-2xl animate-fade-in" id="add-apparel-card">
          <form onSubmit={(e) => { e.preventDefault(); handleAddNewProductSubmit(); }} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Standard Style Title *</label>
                <input 
                  type="text"
                  placeholder="e.g. Vintage Raw Heavy Jacket"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white focus:outline-[#D4AF37]"
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Collection Category *</label>
                <select
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white cursor-pointer"
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value as any)}
                >
                  <option value="T-Shirts">Men's T-Shirts</option>
                  <option value="Shirts">Men's Shirts</option>
                  <option value="Pants">Men's Pants</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Fabric Cost COGS (৳) *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono"
                  value={pCostPrice}
                  onChange={(e) => setPCostPrice(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Regular Price (৳) *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono"
                  value={pRegularPrice}
                  onChange={(e) => setPRegularPrice(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Promotional Price (৳) *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-[#D4AF37] font-mono font-bold"
                  value={pDiscountPrice}
                  onChange={(e) => setPDiscountPrice(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Image Asset Url Address *</label>
              <input 
                type="text"
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono mb-1"
                value={pImage}
                onChange={(e) => setPImage(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Initial Stock Threshold *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white font-mono"
                  value={pStock}
                  onChange={(e) => setPStock(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Tailoring Apparel Sizes *</label>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {availableSizes.map(sz => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSizeSelection(sz)}
                      className={`px-3 py-1.5 rounded font-mono text-[10px] font-bold border transition ${
                        pSizes.includes(sz)
                          ? 'bg-[#D4AF37] border-transparent text-black'
                          : 'bg-black text-zinc-500 border-zinc-800'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Marketing copywriting Description *</label>
              <textarea 
                rows={3}
                placeholder="Write beautiful words about materials, style cuts, packaging..."
                className="w-full bg-black border border-zinc-800 p-2 rounded text-white focus:outline-[#D4AF37]"
                value={pDescription}
                onChange={(e) => setPDescription(e.target.value)}
                required
              />
            </div>
          </form>
        </div>
      )}

      {/* 3. Edit Product Editor Panel */}
      {subPage === 'edit' && (
        <div className="space-y-6" id="edit-product-section">
          {!selectedProductToEdit ? (
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4" id="select-to-edit-panel">
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-mono block mb-2 font-black">Choose a style node to edit:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-3">
                {products.map(p => (
                  <div 
                    key={p.id}
                    onClick={() => handleEditSelectProduct(p)}
                    className="p-3 bg-black rounded-lg border border-zinc-900 hover:border-[#D4AF37]/50 cursor-pointer transition flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center space-x-3 text-left font-sans">
                      <img src={p.image} alt={p.name} className="w-10 h-12 object-cover rounded bg-zinc-800 animate-fade-in" />
                      <div>
                        <h4 className="font-extrabold text-[12px] text-zinc-200 leading-tight">{p.name}</h4>
                        <span className="text-[10px] text-zinc-500 font-mono tracking-wider">{p.category}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[#D4AF37] font-bold block font-mono">৳{p.discountPrice.toLocaleString()}</span>
                      <span className="text-[10px] text-zinc-550 uppercase tracking-wider font-extrabold font-mono text-[9px]">Select</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl shadow-lg relative max-w-2xl animate-fade-in" id="edit-editor-form-box">
              <button 
                onClick={() => setSelectedProductToEdit(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white px-2 py-1 select-none text-[10px] font-mono rounded bg-black cursor-pointer"
                id="close-edit-bt"
              >
                CLOSE
              </button>

              <form onSubmit={(e) => { e.preventDefault(); handleEditProductSubmit(); }} className="space-y-4 text-xs font-sans">
                <div className="text-left mb-2">
                  <span className="text-[10px] text-[#D4AF37] font-mono uppercase font-black">Currently editing:</span>
                  <h3 className="text-sm font-bold text-white uppercase">{selectedProductToEdit.name} (ID: {selectedProductToEdit.id})</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Adjust Name *</label>
                    <input 
                      type="text"
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white focus:outline-[#D4AF37]"
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Adjust Category *</label>
                    <select
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white cursor-pointer"
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value as any)}
                    >
                      <option value="T-Shirts">Men's T-Shirts</option>
                      <option value="Shirts">Men's Shirts</option>
                      <option value="Pants">Men's Pants</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Fabric Cost (৳) *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-800 p-2 rounded font-mono"
                      value={pCostPrice}
                      onChange={(e) => setPCostPrice(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Reg Price (৳) *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-800 p-2 rounded font-mono"
                      value={pRegularPrice}
                      onChange={(e) => setPRegularPrice(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Promo Sale (৳) *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-800 p-2 rounded font-mono text-[#D4AF37] font-bold"
                      value={pDiscountPrice}
                      onChange={(e) => setPDiscountPrice(Number(e.target.value))}
                      required
                />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Edit Stock Level *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-800 p-2 rounded font-mono"
                      value={pStock}
                      onChange={(e) => setPStock(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Toggle Style Sizes *</label>
                    <div className="flex flex-wrap gap-1">
                      {availableSizes.map(sz => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => toggleSizeSelection(sz)}
                          className={`px-2.5 py-1 rounded text-[9px] font-mono font-bold border transition ${
                            pSizes.includes(sz)
                              ? 'bg-[#D4AF37] border-transparent text-black'
                              : 'bg-black text-zinc-500 border-zinc-800'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Adjust Cover URL Address *</label>
                  <input 
                    type="text"
                    className="w-full bg-black border border-zinc-800 p-2 rounded font-mono"
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                  />
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* 4. Delete Product quick triggers */}
      {subPage === 'delete' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="delete-apparel-view">
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-mono font-black block">Apparel style void list:</span>
          <p className="text-[11px] text-zinc-500 italic max-w-md">Voiding a style completely wipes it from the storefront catalog representation.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            {products.map(p => (
              <div 
                key={p.id}
                className="p-3 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs"
              >
                <div className="flex items-center space-x-3 text-left font-sans">
                  <img src={p.image} alt={p.name} className="w-8 h-10 object-cover rounded bg-zinc-800" />
                  <div>
                    <h4 className="font-extrabold text-[12px] text-zinc-200 leading-tight">{p.name}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono">Stock level: {p.stock}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onDeleteProduct(p.id);
                    showBanner('Product Purged Successfully');
                  }}
                  className="bg-red-500/15 hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-lg cursor-pointer transition border border-red-500/10 group flex items-center justify-center h-9 w-9 shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- Common Action Footer for Product Management --- */}
      {(subPage === 'add' || (subPage === 'edit' && selectedProductToEdit)) && (
        <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3" id="products-action-panel">
          <div className="flex items-center space-x-2 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
            <Info size={14} className="text-[#D4AF37]" />
            <span>Style release and publishing tools</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Reset Button */}
            <button 
              onClick={handleResetAction}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition flex items-center space-x-1"
              id="product-btn-reset"
            >
              <RotateCcw size={12} />
              <span>Reset Product</span>
            </button>

            {/* Update Button */}
            <button 
              onClick={handleUpdateAction}
              className="px-4 py-2 bg-zinc-900 hover:bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition"
              id="product-btn-update"
            >
              Update Product
            </button>

            {/* Save Button */}
            <button 
              onClick={handleSaveAction}
              className="px-4 py-2 bg-black hover:bg-zinc-900 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition"
              id="product-btn-save"
            >
              Save Product
            </button>

            {/* Confirm Button */}
            <button 
              onClick={handleConfirmAction}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-mono font-black text-[10px] uppercase cursor-pointer rounded transition flex items-center space-x-1"
              id="product-btn-confirm"
            >
              <Check size={12} />
              <span>Confirm Product</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
