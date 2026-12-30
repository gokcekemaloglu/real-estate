import React from "react";
import PropertyMediaGallery from "./PropertyMediaGallery";
import { getListingBadge } from "../../helper/propertyOptions";
import FavoriteButton from "./FavoriteButton";

const PropertyGallery = ({title, listingType, propertyId, currentPropertyImages}) => {
  const badges = (
    <span className="bg-brand-dark/90 dark:bg-neutral-900/90 border border-brand-gold/30 text-amber-400 text-[10px] uppercase tracking-widest px-4 py-2 font-medium">
      {getListingBadge(listingType)}
    </span>
  );
  
  return (
    <PropertyMediaGallery
      images={currentPropertyImages}
      altText={title}
      badges={badges}
      topRightContent={<FavoriteButton propertyId={propertyId} size="lg" />}
      heroHeightClass="h-100 md:h-125"
      containerBgClass="bg-neutral-200 dark:bg-neutral-950"
      thumbLabel="Portföy Fotoğrafları"
    />
  );
};

export default PropertyGallery;
