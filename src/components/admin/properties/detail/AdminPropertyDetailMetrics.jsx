import React from "react";

const AdminPropertyDetailMetrics = ({property}) => {
  const heatingLabels = {
    none: "Isıtma Yok",
    combi: "Kombi",
    air_conditioner: "Klima",
    electric: "Elektrikli",
    central_share_meter: "Pay Ölçer",
    central: "Merkezi Sistem",
  };
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-sm">
      <h3 className="text-sm lg:text-base uppercase tracking-widest text-brand-gold font-medium border-b border-slate-100 dark:border-slate-800/60 pb-2">
        Metrik Ölçüler & Donanım
      </h3>
      {/* Quantitative metrics and architectural dimension parameters grid matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 text-slate-600 dark:text-slate-400">
        {/* Gross Area Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Brüt Alan
          </span>
          <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
            {property?.grossArea ? `${property.grossArea} m²` : "-"}
          </span>
        </div>
        {/* Net Area Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Net Kullanım
          </span>
          <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
            {property?.netArea ? `${property.netArea} m²` : "-"}
          </span>
        </div>
        {/* Room Count Configuration */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Oda Dağılımı
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {property?.roomCount || "-"}
          </span>
        </div>
        {/* Bathroom Count Configuration */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Banyo Sayısı
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {property?.bathroomCount === null || property?.bathroomCount === undefined ? (
              <span className="text-slate-300 dark:text-slate-700 italic">Belirtilmedi</span>
            ) : (
              `${property?.bathroomCount} Banyo`
            )}
          </span>
        </div>
        {/* Building Age Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Bina Yaşı
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {property?.buildingAge !== undefined && property?.buildingAge !== null && property?.buildingAge !== "" ? `${property?.buildingAge} Yaş` : "-"}
          </span>
        </div>
        {/*  Recent Floor Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Bulunduğu Kat
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {property?.floor !== undefined && property?.floor !== null && property?.floor !== "" ? `${property.floor}. Kat` : "-"}
          </span>
        </div>
        {/*  Total Floors Capacity Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Toplam Kat
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
            {property?.totalFloors ? `${property.totalFloors} Kat` : "-"}
          </span>
        </div>
        {/*  Heating Type Field */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Isıtma Altyapısı
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200 uppercase tracking-tight text-[10px]">
            {property?.heatingType && property?.heatingType !== "none" ? heatingLabels[property?.heatingType] : "Yok"}
          </span>
        </div>

        {/* Property Occupancy Status mapping enum strings safely */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">
            Kullanım Durumu
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-slate-200 uppercase tracking-tight text-[10px]">
            {property?.occupancyStatus === "vacant" ? "Boş" : 
             property?.occupancyStatus === "tenant" ? "Kiracılı" : 
             property?.occupancyStatus === "owner" ? "Mülk Sahibi" : "-"}
          </span>
        </div>
        
      </div>

      {/* Hardware Flags Toggles Boolean Indicator Row */}
      <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-50 dark:border-slate-800/40 text-[10px] uppercase font-medium text-slate-400">
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 ${property?.isFurnished ? "bg-brand-gold" : "bg-slate-300 dark:bg-slate-700"}`}
          ></div>
          <span className={`${property?.isFurnished ? "text-brand-gold" : "text-slate-300 dark:text-slate-700"}`}>{property?.isFurnished ? "Eşyalı" : "Eşyasız"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 ${property?.hasElevator ? "bg-brand-gold" : "bg-slate-300 dark:bg-slate-700"}`}
          ></div>
          <span className={`${property?.hasElevator ? "text-brand-gold" : "text-slate-300 dark:text-slate-700"}`}>{property?.hasElevator ? "Asansör Var" : "Asansör Yok"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 ${property?.hasParking ? "bg-brand-gold" : "bg-slate-300 dark:bg-slate-700"}`}
          ></div>
          <span className={`${property?.hasParking ? "text-brand-gold" : "text-slate-300 dark:text-slate-700"}`}>{property?.hasParking ? "Otopark Var" : "Otopark Yok"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-1.5 h-1.5 ${property?.isLoanEligible ? "bg-brand-gold " : "bg-slate-300 dark:bg-slate-700"}`}
          ></div>
          <span className={`${property?.isLoanEligible ? "text-brand-gold" : "text-slate-300 dark:text-slate-700"}`}>
            {property?.isLoanEligible ? "Krediye Uygun" : "Krediye Uygun Değil"}
          </span>
        </div>
      </div>
      {/* Count of views */}
      <div className="grid grid-cols-1 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/60 text-[9px] uppercase font-medium text-slate-400 text-center">
        <div className="py-1.5 border border-slate-100 dark:border-slate-800/60">
          {property?.viewsCount} Görüntüleme
        </div>
      </div>
      {/* Count of Likes */}
      {property?.favoriteCount > 0 ? (       
        <div className="grid grid-cols-1 gap-2  dark:border-slate-800/60 text-[9px] uppercase font-medium text-slate-400 text-center">
          <div className={`py-1.5 border border-slate-100 dark:border-slate-800/60`}>
            {property?.favoriteCount} Favori
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AdminPropertyDetailMetrics;
