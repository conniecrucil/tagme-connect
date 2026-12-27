import { Link, useParams } from "react-router";
import { CardDesignUpload } from "~/components/CardDesignUpload";
import { useConfiguration } from "~/providers/configuration-provider";

export function meta({ params }: { params: { productId: string } }) {
  const productName = params.productId === 'tag-basic-card' ? 'TAG Basic Card' : 'TAG Core Card';
  const description = params.productId === 'tag-basic-card' 
    ? 'TAG Basic Card - One custom NFC card with personalized smart link. Perfect for simple website redirects and instant connections.'
    : 'TAG Core Card - Complete digital profile with automatic contact saving. One-tap access to your full professional information.';
  
  return [
    { title: `${productName} - TagMe Connections` },
    { name: "description", content: description },
  ];
}

export default function ProductDetail() {
  const { product } = useConfiguration();
  const { productId } = useParams();

  if (!product) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/shop" className="text-gray-600 hover:text-green-600">
              Shop
            </Link>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Product Image */}
            <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                <div className="text-3xl font-bold text-green-600 mb-6">
                  {product.price}
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  {product.description}
                </p>
              </div>

              <div className="space-y-4">
                {productId === 'tag-core-card' && (
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-3">Mobile-First Digital Directory</h3>
                    <p className="text-sm text-green-800 mb-3">
                      Your TAG Core card connects to a mobile-first website that serves as a comprehensive directory of your personal information. This creates a seamless networking experience that makes connections much easier.
                    </p>
                    <div className="text-sm text-green-700 space-y-2">
                      <p><strong>How it works:</strong></p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Tap the card with any NFC-enabled device</li>
                        <li>Instantly access your mobile-optimized profile page</li>
                        <li>View and save your contact information with one tap</li>
                        <li>Access your social media links and website</li>
                      </ul>
                      <p className="mt-3">
                        <strong>Perfect for:</strong> Networking events, business meetings, conferences, and any situation where you want to quickly share your information.
                      </p>
                    </div>
                  </div>
                )}

                {/* Card Design Upload Section */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">
                    Card Design Upload (Optional):
                  </p>
                  <p className="text-xs text-gray-500">
                    Upload the design that will appear on your physical card. JPG or PNG, up to 4 MB. Recommended size: 1050×600 pixels (or 1083×633 with bleed)
                  </p>
                  <CardDesignUpload />
                </div>

                <Link
                  to="request"
                  className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 text-lg rounded"
                >
                  Request your card
                </Link>
                <p className="text-sm text-gray-600">
                  Send us your request and we'll email you a secure payment link.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
