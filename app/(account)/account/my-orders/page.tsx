import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  CircleDot,
  Gift,
  Heart,
  LocateFixed,
  LogOut,
  Mail,
  MapPin,
  Moon,
  PackageCheck,
  RotateCcw,
  Search,
  ShoppingBag,
  Truck,
  User,
  WalletCards,
} from "lucide-react";

const navItems = ["Pages", "Men", "Women", "Kids", "Home", "Sales"];

const accountNav = [
  { label: "Personal Info", href: "/account/personal-info", icon: User },
  { label: "My Orders", href: "/account/my-orders", icon: ShoppingBag, active: true },
  { label: "Order Details", href: "/account/order-details", icon: PackageCheck },
  { label: "Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Payment", href: "/account/payment", icon: WalletCards },
  { label: "Email Newsletter", href: "/account/email-newsletter", icon: Mail },
  { label: "Gift Cards", href: "/account/gift-cards", icon: Gift },
  { label: "Returns & Refunds", href: "/account/returns-and-refunds", icon: RotateCcw },
];

const orders = [
  {
    status: "Order in progress",
    number: "72813820",
    date: "04/08/2024",
    total: "$229",
    deliveryLabel: "Estimated delivery:",
    deliveryDate: "Wednesday, Aug 7 2024",
    address: "280 Suzanne Throughway, New York, Breannabury, OR 45801, US",
    progress: "progress",
    items: [
      {
        title: "Nike SB Zoom Blazer Mid Electric",
        price: "$150",
        image: "/products/nike-alphafly-3-electric.jpg",
        color: "White",
        size: "US 10",
        quantity: "1",
      },
      {
        title: "Windrunner",
        price: "$40",
        oldPrice: "$60",
        sale: true,
        image: "/products/white-shirt.jpg",
        color: "Gray",
        size: "M",
        quantity: "1",
      },
      {
        title: "White Jeans",
        price: "$39",
        image: "/products/slim-lyocell-trousers.jpg",
        color: "White",
        size: "M",
        quantity: "1",
      },
    ],
  },
  {
    status: "Order delivered",
    number: "90114853",
    date: "04/08/2024",
    total: "$69.00",
    deliveryLabel: "Delivered:",
    deliveryDate: "Friday, May 31 2024",
    address: "280 Suzanne Throughway, New York, Breannabury, OR 45801, US",
    progress: "delivered",
    items: [
      {
        title: "Embroidered Hoodie",
        price: "$69",
        image: "/products/embroidered-hoodie.jpg",
        color: "Brown/Red",
        size: "US 7",
        quantity: "1",
      },
    ],
  },
];

const footerColumns = [
  {
    title: "Help",
    links: ["Help Center", "FAQs", "Subscription", "Order Status", "Returns & Exchanges", "Contact Us"],
  },
  {
    title: "Resources",
    links: ["Gift Cards", "Find a Store", "Membership"],
  },
  {
    title: "Company",
    links: ["Newsroom", "New features", "Careers", "Investors", "Purpose"],
  },
];

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-[#6b778c]" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1" fill="#6b778c" stroke="none" />
    </svg>
  );
}

function YoutubeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="3" stroke="#6b778c" strokeWidth="1.8" />
      <path d="M10 9.5 15 12l-5 2.5Z" fill="#6b778c" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="bg-white text-[#16284a]">
      <div className="mx-auto max-w-[1620px] px-10 pt-4">
        <header className="flex h-[92px] items-start justify-between">
          <div className="flex w-[140px] items-start gap-1 pt-2">
            <ChevronDown className="mt-2 h-5 w-5 stroke-[1.8]" />
            <CircleDot className="-mt-1 h-5 w-5 fill-[#5c64ff] text-[#5c64ff]" />
          </div>

          <nav className="flex items-center gap-[54px] pt-3 text-[16px] font-normal">
            {navItems.map((item) => (
              <Link key={item} href="/" className="text-[#0f1d3b]">
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex w-[160px] items-center justify-end gap-7 pt-2 text-[#0f1d3b]">
            <Search className="h-5 w-5 stroke-[1.9]" />
            <div className="relative">
              <Heart className="h-5 w-5 stroke-[1.9]" />
              <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                2
              </span>
            </div>
            <div className="relative">
              <ShoppingBag className="h-5 w-5 stroke-[1.9]" />
              <span className="absolute -right-3 -top-4 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#121d34] px-1 text-[11px] font-medium text-white">
                3
              </span>
            </div>
            <Image
              src="/images/img10.webp"
              alt="Profile"
              width={38}
              height={38}
              className="h-[38px] w-[38px] rounded-full object-cover"
            />
          </div>
        </header>
      </div>

      <main className="mt-[2px] border-b border-[#e7ebf0]">
        <div className="mx-auto grid max-w-[1920px] grid-cols-[496px_1fr]">
          <aside className="border-r border-[#e7ebf0] pb-[120px] pl-[150px] pr-9 pt-[30px]">
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[#102749]">Account</h1>

            <nav className="mt-8">
              <div className="space-y-[2px]">
                {accountNav.slice(0, 6).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`flex h-[46px] items-center gap-5 rounded-[12px] px-4 text-[17px] ${
                        item.active ? "bg-[#f2f4f7] text-[#102749]" : "text-[#102749]"
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mx-[12px] mt-[28px] h-px bg-[#e1e6ee]" />

              <div className="mt-[26px] space-y-[2px]">
                {accountNav.slice(6).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.label} href={item.href} className="flex h-[46px] items-center gap-5 px-4 text-[17px] text-[#102749]">
                      <Icon className="h-5 w-5 stroke-[1.8]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mx-[12px] mt-[28px] h-px bg-[#e1e6ee]" />

              <Link href="/" className="mt-[26px] flex h-[46px] items-center gap-5 px-4 text-[17px] text-[#102749]">
                <LogOut className="h-5 w-5 stroke-[1.8]" />
                <span>Logout</span>
              </Link>
            </nav>
          </aside>

          <section className="px-[40px] pb-[116px] pt-[48px]">
            <div className="flex items-start justify-between">
              <h2 className="text-[42px] font-semibold tracking-[-0.04em] text-[#102749]">Order history</h2>
              <div className="flex items-center gap-4 pt-2 text-[16px] text-[#102749]">
                <span className="font-semibold">2 orders</span>
                <span>placed in:</span>
                <button className="flex items-center gap-2">
                  <span>2024</span>
                  <ChevronDown className="h-4 w-4 stroke-[2]" />
                </button>
              </div>
            </div>

            <div className="mt-[26px] flex items-center gap-8 border-b border-[#dfe4ec] text-[17px]">
              <button className="-mb-px border-b-2 border-[#18253d] pb-4 text-[#102749]">Orders</button>
              <button className="pb-4 text-[#71809a]">Open orders</button>
              <button className="pb-4 text-[#71809a]">Cancelled orders</button>
            </div>

            <div className="mt-[30px] space-y-[24px]">
              {orders.map((order) => (
                <div key={order.number} className="rounded-[22px] bg-[#f7f7f8] p-[8px]">
                  <div className="rounded-[18px] bg-white">
                    <div className="grid grid-cols-4 gap-8 rounded-[18px] bg-[#f3f5f8] px-[30px] py-[24px]">
                      <div>
                        <p className="text-[16px] text-[#71809a]">Status</p>
                        <div className="mt-3 flex items-center gap-3">
                          {order.progress === "progress" ? (
                            <span className="h-3 w-3 rounded-full bg-[#19b751]" />
                          ) : (
                            <Check className="h-5 w-5 stroke-[2] text-[#102749]" />
                          )}
                          <p className="text-[17px] font-semibold text-[#102749]">{order.status}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-[16px] text-[#71809a]">Order number</p>
                        <p className="mt-3 text-[17px] font-semibold text-[#102749]">{order.number}</p>
                      </div>
                      <div>
                        <p className="text-[16px] text-[#71809a]">Order date</p>
                        <p className="mt-3 text-[17px] font-semibold text-[#102749]">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[16px] text-[#71809a]">Total</p>
                        <p className="mt-3 text-[17px] font-semibold text-[#102749]">{order.total}</p>
                      </div>
                    </div>

                    <div className="px-[30px] py-[24px]">
                      <div className="flex items-start justify-between">
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 text-[16px] text-[#4f5f79]">
                            <Truck className="h-5 w-5 stroke-[1.8]" />
                            <span>
                              {order.deliveryLabel}{" "}
                              <span className="font-semibold text-[#102749]">{order.deliveryDate}</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-[16px] text-[#4f5f79]">
                            <MapPin className="h-5 w-5 stroke-[1.8]" />
                            <span>{order.address}</span>
                          </div>
                        </div>

                        <button className="h-[42px] rounded-[12px] bg-[#131d33] px-5 text-[16px] font-semibold text-white">
                          Order details
                        </button>
                      </div>
                    </div>

                    {order.progress === "progress" ? (
                      <div className="border-t border-[#e1e6ee] px-[30px] pb-[24px] pt-[30px]">
                        <div className="grid grid-cols-4 gap-4">
                          <div>
                            <div className="flex items-center gap-3">
                              <Check className="h-5 w-5 stroke-[2] text-[#102749]" />
                              <span className="text-[17px] text-[#102749]">Order placed</span>
                            </div>
                            <div className="mt-4 h-[8px] rounded-full bg-[#121c33]" />
                          </div>
                          <div>
                            <div className="text-[17px] text-[#102749]">Preparing order</div>
                            <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                          </div>
                          <div>
                            <div className="text-[17px] text-[#9ea7b8]">Shipped</div>
                            <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                          </div>
                          <div>
                            <div className="text-[17px] text-[#9ea7b8]">Delivered</div>
                            <div className="mt-4 h-[8px] rounded-full bg-[#e3e7ed]" />
                          </div>
                        </div>
                      </div>
                    ) : null}

                    <div className={`${order.progress === "progress" ? "border-t border-[#e1e6ee]" : "border-t border-[#e1e6ee]"} px-[30px]`}>
                      {order.items.map((product) => (
                        <div key={product.title} className="grid grid-cols-[160px_1fr] gap-8 border-b border-[#e1e6ee] py-[30px] last:border-b-0">
                          <div className="relative h-[200px] overflow-hidden rounded-[18px] bg-[#f4f4f5]">
                            <Image src={product.image} alt={product.title} fill className="object-cover" />
                          </div>

                          <div>
                            <h3 className="text-[18px] font-medium text-[#102749]">{product.title}</h3>
                            <div className="mt-2 flex items-center gap-2 text-[16px]">
                              {product.oldPrice ? <span className="text-[#71809a] line-through">{product.oldPrice}</span> : null}
                              <span className={product.sale ? "text-[#ff2f2f]" : "text-[#102749]"}>{product.price}</span>
                            </div>

                            <div className="mt-5 grid grid-cols-3 gap-8">
                              <div>
                                <p className="text-[16px] text-[#71809a]">Color</p>
                                <p className="mt-2 text-[16px] text-[#102749]">{product.color}</p>
                              </div>
                              <div>
                                <p className="text-[16px] text-[#71809a]">Size</p>
                                <p className="mt-2 text-[16px] text-[#102749]">{product.size}</p>
                              </div>
                              <div>
                                <p className="text-[16px] text-[#71809a]">Quantity</p>
                                <p className="mt-2 text-[16px] text-[#102749]">{product.quantity}</p>
                              </div>
                            </div>

                            <div className="mt-7 flex gap-3">
                              <button className="h-[38px] rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                                Buy it again
                              </button>
                              <button className="h-[38px] rounded-[12px] border border-[#dbe2ea] px-4 text-[16px] text-[#102749]">
                                Write a product review
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="mx-auto max-w-[1620px] px-[150px] pb-16 pt-[98px]">
          <div className="max-w-[560px]">
            <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#102749]">Subscribe &amp; get 10% off</h3>
            <div className="mt-6 flex max-w-[562px] gap-[10px]">
              <input
                type="email"
                placeholder="Enter email address"
                className="h-[58px] flex-1 rounded-[14px] border border-[#dbe2ea] px-5 text-[16px] text-[#102749] outline-none placeholder:text-[#9aa6ba]"
              />
              <button className="h-[58px] rounded-[14px] bg-[#111c33] px-7 text-[16px] font-semibold text-white">
                Sign up
              </button>
            </div>
          </div>

          <div className="mt-[72px] grid grid-cols-[1fr_1fr_1fr_320px] gap-10">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="text-[17px] font-semibold text-[#102749]">{column.title}</h4>
                <ul className="mt-6 space-y-5 text-[17px] text-[#64748d]">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="/">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pl-4">
              <div className="space-y-6 text-[17px] text-[#102749]">
                <Link href="/" className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 stroke-[1.9]" />
                  <span>Location</span>
                  <ChevronDown className="ml-1 h-5 w-5 stroke-[1.9] rotate-[-90deg]" />
                </Link>
                <Link href="/" className="flex items-center gap-3">
                  <LocateFixed className="h-5 w-5 stroke-[1.9]" />
                  <span>United Kingdom</span>
                  <ChevronDown className="ml-1 h-5 w-5 stroke-[1.9] rotate-[-90deg]" />
                </Link>
                <Link href="/" className="flex items-center gap-3">
                  <Mail className="h-5 w-5 stroke-[1.9]" />
                  <span>Send us feedback</span>
                  <ChevronDown className="ml-1 h-5 w-5 stroke-[1.9] rotate-[-90deg]" />
                </Link>
              </div>

              <div className="mt-[52px]">
                <h4 className="text-[17px] font-semibold text-[#102749]">Stay connected</h4>
                <div className="mt-7 flex items-center gap-7 text-[#6b778c]">
                  <InstagramLogo />
                  <span className="text-[24px] leading-none">X</span>
                  <YoutubeLogo />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[82px] flex items-center gap-5 text-[15px] text-[#6a7690]">
            <span>&copy; 2026 Preline Labs.</span>
            <span>&bull;</span>
            <Link href="/help/about-topic">Terms</Link>
            <span>&bull;</span>
            <Link href="/help">Privacy</Link>
            <span>&bull;</span>
            <Link href="/help/about-topic">Your Privacy Choices</Link>
            <Moon className="ml-1 h-5 w-5 stroke-[1.8]" />
          </div>
        </div>
      </footer>
    </div>
  );
}




