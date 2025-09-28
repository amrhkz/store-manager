import Container from "@/components/container/container";
import PhysicalBarcodeScanner from "@/components/physical-barcode-scanner/physical-barcode-scanner";
import React from "react";

function Home() {
  return (
    // <div className="home">
    //   <div className="box">
    //     <div className="card">
    //       <div className="card-content">
    //         <PhysicalBarcodeScanner />
    //         {/* {loading && <LoadingState />}

    //         {error && (
    //           <Alert
    //             severity="error"
    //             sx={{ mt: 2, borderRadius: "12px" }}
    //             onClose={clearError}
    //           >
    //             {error}
    //           </Alert>
    //         )}

    //         {product && !showProductForm && (
    //           <ProductCard product={product} onEdit={closeProductForm} />
    //         )} */}
    //       </div>
    //     </div>
    //   </div>
    //   {/* {showProductForm && (
    //     <div className="box">
    //       <ProductForm
    //         product={product}
    //         mode={formMode}
    //         onSave={handleSaveProduct}
    //         onCancel={closeProductForm}
    //       />
    //     </div>
    //   )} */}
    // </div>
    <Container>
      <PhysicalBarcodeScanner />
    </Container>
  );
}

export default Home;
