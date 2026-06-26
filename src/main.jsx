import React, { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import mainImage from "../assets/main.png";
import productsBackground from "../assets/ProductosBackground.png";
import bottomCard from "../assets/tarjetainferior.png";
import giroImage from "../assets/Giros.png";
import extractionImage from "../assets/Extraccion ref.png";
import depositImage from "../assets/InsercionEfectivo.png";
import cardImage from "../assets/tarjeta.png";
import logoFallback from "../assets/logo.svg";
import "./styles.css";

const products = [
  {
    title: "Cambio de Moneda",
    text: "Compra y venta de divisas al mejor tipo de cambio",
    tag: "Tasas actualizadas",
    icon: "exchange",
  },
  {
    title: "Enviar / Recibir Remesa",
    text: "Envia dinero al instante o recibe remesas del exterior",
    tag: "Codigo o beneficiario",
    icon: "send",
  },
  {
    title: "Crear Giro",
    text: "Realiza giros nacionales de forma rapida y segura",
    tag: "Destino nacional",
    icon: "wallet",
  },
  {
    title: "Extraccion de Dinero",
    text: "Retira efectivo de tu tarjeta Antilla en CADECA",
    tag: "Efectivo disponible",
    icon: "cash",
  },
  {
    title: "Insercion de Efectivo",
    text: "Deposita efectivo en tu tarjeta Antilla en CADECA",
    tag: "Recarga en caja",
    icon: "deposit",
  },
  {
    title: "Mi Tarjeta Antilla",
    text: "Consulta saldo, movimientos y detalles de tu tarjeta",
    tag: "Saldo y movimientos",
    icon: "card",
  },
];

const exchangeRates = [
  {
    code: "USD / CUP",
    name: "Dólar / Peso Cubano",
    buy: "245.00",
    sell: "250.50",
    flags: ["us", "cu"],
  },
  {
    code: "EUR / CUP",
    name: "Euro / Peso Cubano",
    buy: "266.80",
    sell: "272.90",
    flags: ["eu", "cu"],
  },
  {
    code: "USDT / USD",
    name: "Tether / Dólar",
    buy: "0.9990",
    sell: "1.0020",
    flags: ["usdt", "us"],
  },
  {
    code: "USDC / USD",
    name: "USD Coin / Dólar",
    buy: "0.9990",
    sell: "1.0020",
    flags: ["usdc", "us"],
  },
  {
    code: "MXN / CUP",
    name: "Peso Mexicano / Peso Cubano",
    buy: "13.65",
    sell: "14.25",
    flags: ["mx", "cu"],
  },
  {
    code: "CAD / CUP",
    name: "Dólar Canadiense / Peso Cubano",
    buy: "179.80",
    sell: "184.30",
    flags: ["ca", "cu"],
  },
  {
    code: "JPY / CUP",
    name: "Yen Japonés / Peso Cubano",
    buy: "1.56",
    sell: "1.62",
    flags: ["jp", "cu"],
  },
];

const currencies = [
  { code: "USD", name: "Dólar Estadounidense", flag: "us" },
  { code: "CUP", name: "Peso Cubano", flag: "cu" },
  { code: "EUR", name: "Euro", flag: "eu" },
  { code: "USDT", name: "Tether", flag: "usdt" },
  { code: "USDC", name: "USD Coin", flag: "usdc" },
  { code: "MXN", name: "Peso Mexicano", flag: "mx" },
  { code: "CAD", name: "Dólar Canadiense", flag: "ca" },
  { code: "JPY", name: "Yen Japonés", flag: "jp" },
];

const ratesByPair = exchangeRates.reduce((rates, rate) => {
  const [from, to] = rate.code.split(" / ");

  rates[`${from}-${to}`] = {
    from,
    to,
    buy: Number(rate.buy),
    sell: Number(rate.sell),
  };

  return rates;
}, {});

const getCurrency = (code) => currencies.find((currency) => currency.code === code) || currencies[0];

const getRateInfo = (from, to, mode) => {
  if (from === to) {
    return { rate: 1, from, to, available: true };
  }

  const direct = ratesByPair[`${from}-${to}`];
  if (direct) {
    return { rate: direct[mode], from, to, available: true };
  }

  const inverse = ratesByPair[`${to}-${from}`];
  if (inverse) {
    return { rate: 1 / inverse[mode], from, to, available: true };
  }

  return { rate: 0, from, to, available: false };
};

const formatAmount = (value, currencyCode) => {
  if (!Number.isFinite(value)) {
    return "0.00";
  }

  return value.toLocaleString("en-US", {
    minimumFractionDigits: currencyCode === "USDT" ? 4 : 2,
    maximumFractionDigits: currencyCode === "USDT" ? 4 : 2,
  });
};

const formatRate = (value) => {
  if (!Number.isFinite(value)) {
    return "--";
  }

  return value < 10 ? value.toFixed(4) : value.toFixed(2);
};

const ProductIcon = ({ type }) => {
  const icons = {
    exchange: (
      <>
        <circle cx="21" cy="24" r="8" />
        <circle cx="35" cy="32" r="8" />
        <path d="M18 24h6M21 20v8M32 32h6" />
        <path d="M40 17c5 4 7 10 5 16M44 18h-8M12 39c-5-4-7-10-5-16M8 38h8" />
      </>
    ),
    send: (
      <>
        <path d="M8 30 48 10 32 48l-6-16Z" />
        <path d="m26 32 10-10" />
      </>
    ),
    wallet: (
      <>
        <path d="M10 18h33a5 5 0 0 1 5 5v21H13a5 5 0 0 1-5-5V18a5 5 0 0 1 5-5h27" />
        <path d="M35 30h14v10H35a5 5 0 0 1 0-10Z" />
        <circle cx="39" cy="35" r="1" />
      </>
    ),
    cash: (
      <>
        <rect x="11" y="16" width="34" height="25" rx="2" />
        <path d="M16 22h24M16 35h24" />
        <circle cx="28" cy="29" r="5" />
        <path d="M28 25v8" />
      </>
    ),
    deposit: (
      <>
        <rect x="10" y="14" width="36" height="22" rx="2" />
        <circle cx="28" cy="25" r="6" />
        <path d="M28 17v16M20 43h16M28 35v10M22 39l6 6 6-6" />
      </>
    ),
    qr: (
      <>
        <path d="M12 12h12v12H12zM32 12h12v12H32zM12 32h12v12H12z" />
        <path d="M32 32h4M40 32h4M32 38h12M32 44h4M40 44h4" />
      </>
    ),
    card: (
      <>
        <rect x="9" y="16" width="38" height="26" rx="4" />
        <path d="M9 24h38M17 34h9M34 34h5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
};

const ExchangeIcon = ({ type }) => {
  const icons = {
    swap: (
      <>
        <path d="M17 21h22l-6-6" />
        <path d="M39 35H17l6 6" />
        <path d="M33 15l6 6-6 6M23 29l-6 6 6 6" />
      </>
    ),
    trend: (
      <>
        <circle cx="16" cy="38" r="2" />
        <circle cx="26" cy="28" r="2" />
        <circle cx="36" cy="32" r="2" />
        <circle cx="44" cy="18" r="2" />
        <path d="M18 36l6-6 10 2 8-12" />
        <path d="M39 18h5v5" />
      </>
    ),
    calculator: (
      <>
        <rect x="14" y="10" width="28" height="36" rx="4" />
        <path d="M20 17h16v8H20zM20 31h4M28 31h4M36 31h4M20 38h4M28 38h4M36 38h4" />
      </>
    ),
    receipt: (
      <>
        <path d="M16 10h24v36l-4-3-4 3-4-3-4 3-4-3-4 3Z" />
        <path d="M22 20h12M22 28h12M22 36h8" />
      </>
    ),
    user: (
      <>
        <circle cx="28" cy="20" r="7" />
        <path d="M15 44c2-8 7-12 13-12s11 4 13 12" />
      </>
    ),
    id: (
      <>
        <rect x="12" y="16" width="32" height="24" rx="3" />
        <circle cx="22" cy="27" r="4" />
        <path d="M18 35c1-4 3-6 4-6s3 2 4 6M31 25h8M31 32h8" />
      </>
    ),
    phone: (
      <>
        <path d="M20 12 14 18c1 12 12 23 24 24l6-6-8-8-4 4c-4-2-7-5-9-9l4-4Z" />
      </>
    ),
    check: (
      <>
        <circle cx="28" cy="28" r="18" />
        <path d="m19 28 6 6 13-14" />
      </>
    ),
    barcode: (
      <>
        <path d="M14 14v28M20 18v20M26 12v32M32 18v20M38 14v28M44 20v16" />
      </>
    ),
    clock: (
      <>
        <circle cx="28" cy="28" r="18" />
        <path d="M28 18v11l8 5" />
      </>
    ),
    plane: (
      <>
        <path d="M10 30 46 12 34 46l-7-14Z" />
        <path d="m27 32 10-10" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      {icons[type]}
    </svg>
  );
};

const Flag = ({ type }) => <span className={`currency-flag currency-flag-${type}`} aria-hidden="true" />;

const CurrencyPicker = ({ label, value, pickerId, openPicker, onToggle, onSelect }) => {
  const selectedCurrency = getCurrency(value);
  const isOpen = openPicker === pickerId;

  return (
    <div className="currency-field">
      <p>{label}</p>
      <button className="currency-select" type="button" onClick={() => onToggle(isOpen ? null : pickerId)}>
        <Flag type={selectedCurrency.flag} />
        <div>
          <strong>{selectedCurrency.code}</strong>
          <span>{selectedCurrency.name}</span>
        </div>
        <span className="select-chevron">⌄</span>
      </button>

      {isOpen ? (
        <div className="currency-menu">
          {currencies.map((currency) => (
            <button
              className={currency.code === value ? "active" : ""}
              key={currency.code}
              type="button"
              onClick={() => {
                onSelect(currency.code);
                onToggle(null);
              }}
            >
              <Flag type={currency.flag} />
              <span>
                <strong>{currency.code}</strong>
                <small>{currency.name}</small>
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

const RateRow = ({ rate }) => (
  <article className="rate-row">
    <div className="rate-pair">
      <div className="rate-flags">
        <Flag type={rate.flags[0]} />
        <span>/</span>
        <Flag type={rate.flags[1]} />
      </div>
      <div>
        <h2>{rate.code}</h2>
        <p>{rate.name}</p>
      </div>
    </div>
    <div className="rate-values">
      <div>
        <span>COMPRA</span>
        <strong className="rate-buy">{rate.buy}</strong>
      </div>
      <div>
        <span>VENTA</span>
        <strong className="rate-sell">{rate.sell}</strong>
      </div>
    </div>
    <span className="rate-arrow" aria-hidden="true">
      ›
    </span>
  </article>
);

const RemittanceIcon = ({ type }) => (
  <span className="remittance-icon" aria-hidden="true">
    <ExchangeIcon type={type} />
  </span>
);

const RemittanceField = ({ icon, label, value, onChange }) => (
  <div className="remittance-field">
    <RemittanceIcon type={icon} />
    <label>{label}</label>
    <input value={value} onChange={(event) => onChange(event.target.value)} />
  </div>
);

const RemittanceOption = ({ icon, title, text }) => (
  <article className="remittance-option">
    <RemittanceIcon type={icon} />
    <div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <span aria-hidden="true">›</span>
  </article>
);

const routes = {
  home: "/",
  services: "/servicios",
  exchange: "/cambio-moneda",
  remittance: "/remesas",
  giro: "/giros",
  extraction: "/extraccion-dinero",
  deposit: "/insercion-efectivo",
  card: "/tarjeta-antilla",
};

const screensByPath = {
  "/": "home",
  "/servicios": "services",
  "/cambio-moneda": "exchange",
  "/remesas": "remittance",
  "/giros": "giro",
  "/extraccion-dinero": "extraction",
  "/insercion-efectivo": "deposit",
  "/tarjeta-antilla": "card",
};

const getScreenFromPath = () => screensByPath[window.location.pathname] || "home";

const BackButton = ({ onClick }) => (
  <button className="back-button" type="button" aria-label="Regresar" onClick={onClick}>
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 5 8 12l7 7" />
    </svg>
    <span>Regresar</span>
  </button>
);

const App = () => {
  const [screen, setScreen] = useState(getScreenFromPath);
  const [originCurrency, setOriginCurrency] = useState("USD");
  const [destinationCurrency, setDestinationCurrency] = useState("CUP");
  const [amount, setAmount] = useState("100.00");
  const [rateMode, setRateMode] = useState("buy");
  const [openPicker, setOpenPicker] = useState(null);
  const [remittanceCode, setRemittanceCode] = useState("RM-458921");
  const [beneficiary, setBeneficiary] = useState("María González Pérez");
  const [documentNumber, setDocumentNumber] = useState("12345678901");
  const [phone, setPhone] = useState("+53 5 123 4567");
  const [remittanceStatus, setRemittanceStatus] = useState("found");
  const [remittanceMode, setRemittanceMode] = useState("receive");
  const [sendDestination, setSendDestination] = useState("Europa");
  const [sendRecipient, setSendRecipient] = useState("Carlos Martín Ruiz");
  const [sendAmount, setSendAmount] = useState("250.00");
  const [sendPhone, setSendPhone] = useState("+34 612 345 678");

  const numericAmount = Number(amount) || 0;
  const rateInfo = getRateInfo(originCurrency, destinationCurrency, rateMode);
  const receivedAmount = rateInfo.available ? numericAmount * rateInfo.rate : 0;
  const foundRemittance = remittanceStatus === "found";

  const findRemittance = () => {
    const hasMatch =
      remittanceCode.trim().toUpperCase() === "RM-458921" &&
      beneficiary.trim().length > 0 &&
      documentNumber.trim().length > 0;

    setRemittanceStatus(hasMatch ? "found" : "missing");
  };

  const navigate = (nextScreen) => {
    const path = routes[nextScreen] || routes.home;
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setScreen(nextScreen);
  };

  useEffect(() => {
    const handlePopState = () => setScreen(getScreenFromPath());

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (screen === "home") {
    return (
      <main className="main-cover" onClick={() => navigate("services")} role="button" tabIndex={0}>
        <img src={mainImage} alt="Antilla Capital" />
        <p className="continue-hint">Toca para continuar</p>
      </main>
    );
  }

  if (screen === "exchange") {
    return (
      <main className="exchange-screen">
        <img className="exchange-background" src={productsBackground} alt="" />
        <BackButton onClick={() => navigate("services")} />
        <img
          className="top-logo"
          src="/assets/logo.png"
          alt="Antilla Capital"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = logoFallback;
          }}
        />
        <section className="exchange-content" aria-label="Cambio de moneda">
          <div className="exchange-heading">
            <h1>Cambio de Moneda</h1>
            <p>Consulta tasas y realiza conversiones de forma simple</p>
          </div>

          <section className="converter-panel" aria-label="Conversor de moneda">
            <div className="currency-selects">
              <CurrencyPicker
                label="Moneda origen"
                value={originCurrency}
                pickerId="origin"
                openPicker={openPicker}
                onToggle={setOpenPicker}
                onSelect={setOriginCurrency}
              />

              <button
                className="swap-button"
                type="button"
                aria-label="Intercambiar monedas"
                onClick={() => {
                  setOriginCurrency(destinationCurrency);
                  setDestinationCurrency(originCurrency);
                  setOpenPicker(null);
                }}
              >
                <ExchangeIcon type="swap" />
              </button>

              <CurrencyPicker
                label="Moneda destino"
                value={destinationCurrency}
                pickerId="destination"
                openPicker={openPicker}
                onToggle={setOpenPicker}
                onSelect={setDestinationCurrency}
              />
            </div>

            <div className="amount-grid">
              <div className="amount-field">
                <p>Monto</p>
                <div>
                  <input
                    aria-label="Monto a convertir"
                    inputMode="decimal"
                    min="0"
                    type="number"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                  />
                  <span>{originCurrency}</span>
                </div>
              </div>
              <span className="amount-equals">=</span>
              <div className="amount-field">
                <p>Recibes</p>
                <div>
                  <strong>{rateInfo.available ? formatAmount(receivedAmount, destinationCurrency) : "--"}</strong>
                  <span>{destinationCurrency}</span>
                </div>
              </div>
            </div>

            <div className="reference-rate">
              <div className="reference-copy">
                <span className="reference-icon">
                  <ExchangeIcon type="trend" />
                </span>
                <div>
                  <p>Tasa de referencia</p>
                  <strong>
                    {rateInfo.available
                      ? `1 ${originCurrency} = ${formatRate(rateInfo.rate)} ${destinationCurrency}`
                      : "Tasa no disponible"}
                  </strong>
                </div>
              </div>
              <div className="rate-toggle" aria-label="Tipo de tasa">
                <button
                  className={rateMode === "buy" ? "active" : ""}
                  type="button"
                  onClick={() => setRateMode("buy")}
                >
                  Compra
                </button>
                <button
                  className={rateMode === "sell" ? "active" : ""}
                  type="button"
                  onClick={() => setRateMode("sell")}
                >
                  Venta
                </button>
              </div>
            </div>

            <p className="rates-note">ⓘ Las tasas pueden variar según el monto y disponibilidad.</p>
          </section>

          <section className="rates-list" aria-label="Tasas disponibles">
            {exchangeRates.map((rate) => (
              <RateRow key={rate.code} rate={rate} />
            ))}
          </section>

          <p className="rates-updated">↻ Tasas actualizadas: 24/05/2025 · 10:30 AM</p>

          <p className="security-note">Transacciones seguras y confiables con Antilla</p>
        </section>
      </main>
    );
  }

  if (screen === "remittance") {
    return (
      <main className="remittance-screen">
        <img className="remittance-background" src={productsBackground} alt="" />
        <BackButton onClick={() => navigate("services")} />
        <img
          className="top-logo"
          src="/assets/logo.png"
          alt="Antilla Capital"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = logoFallback;
          }}
        />
        <section className="remittance-heading" aria-label="Enviar o recibir remesa">
          <h1>Enviar / Recibir Remesa</h1>
          <p>Envía dinero al instante o recibe remesas del exterior</p>
        </section>
        <section className="remittance-content" aria-label="Detalle de remesa">
          <section className="remittance-panel" aria-label="Formulario de remesa">
            <div className="remittance-tabs">
              <button
                className={remittanceMode === "receive" ? "active" : ""}
                type="button"
                onClick={() => setRemittanceMode("receive")}
              >
                Recibir remesa
              </button>
              <button
                className={remittanceMode === "send" ? "active" : ""}
                type="button"
                onClick={() => setRemittanceMode("send")}
              >
                Enviar remesa
              </button>
            </div>

            {remittanceMode === "receive" ? (
              <>
                <div className="remittance-fields">
                  <RemittanceField
                    icon="receipt"
                    label="Código de remesa"
                    value={remittanceCode}
                    onChange={setRemittanceCode}
                  />
                  <RemittanceField icon="user" label="Beneficiario" value={beneficiary} onChange={setBeneficiary} />
                  <RemittanceField
                    icon="id"
                    label="Documento"
                    value={documentNumber}
                    onChange={setDocumentNumber}
                  />
                  <RemittanceField icon="phone" label="Teléfono" value={phone} onChange={setPhone} />
                </div>

                <div className={`remittance-found ${foundRemittance ? "" : "missing"}`}>
                  <div className="remittance-found-title">
                    <RemittanceIcon type={foundRemittance ? "check" : "receipt"} />
                    <h2>{foundRemittance ? "Remesa encontrada" : "Remesa no encontrada"}</h2>
                  </div>
                  {foundRemittance ? (
                    <div className="remittance-summary">
                      <div>
                        <span>Monto</span>
                        <strong>120.00 USD</strong>
                      </div>
                      <div>
                        <span>Entrega</span>
                        <strong>Efectivo / Tarjeta Antilla</strong>
                      </div>
                      <div>
                        <span>Estado</span>
                        <strong className="available">Disponible</strong>
                      </div>
                    </div>
                  ) : (
                    <p className="remittance-missing-text">Verifica los datos e intenta consultar nuevamente.</p>
                  )}
                </div>

                <div className="remittance-actions">
                  <button className="primary" type="button" disabled={!foundRemittance}>
                    Recibir
                  </button>
                  <button type="button" onClick={findRemittance}>
                    Consultar
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="remittance-fields">
                  <div className="remittance-field">
                    <RemittanceIcon type="plane" />
                    <label>Destino</label>
                    <select value={sendDestination} onChange={(event) => setSendDestination(event.target.value)}>
                      <option>Europa</option>
                      <option>Estados Unidos</option>
                      <option>México</option>
                      <option>Canadá</option>
                    </select>
                  </div>
                  <RemittanceField icon="user" label="Beneficiario" value={sendRecipient} onChange={setSendRecipient} />
                  <RemittanceField icon="receipt" label="Monto a enviar" value={sendAmount} onChange={setSendAmount} />
                  <RemittanceField icon="phone" label="Teléfono" value={sendPhone} onChange={setSendPhone} />
                </div>

                <div className="remittance-found">
                  <div className="remittance-found-title">
                    <RemittanceIcon type="check" />
                    <h2>Envío preparado</h2>
                  </div>
                  <div className="remittance-summary">
                    <div>
                      <span>Destino</span>
                      <strong>{sendDestination}</strong>
                    </div>
                    <div>
                      <span>Entrega</span>
                      <strong>Cuenta / Punto autorizado</strong>
                    </div>
                    <div>
                      <span>Estado</span>
                      <strong className="available">Listo</strong>
                    </div>
                  </div>
                </div>

                <div className="remittance-actions">
                  <button className="primary" type="button">
                    Enviar
                  </button>
                  <button type="button">Validar</button>
                </div>
              </>
            )}
          </section>

          <section className="remittance-options" aria-label="Opciones de consulta">
            <RemittanceOption icon="barcode" title="Por código" text="Consulta rápida de remesas" />
            <RemittanceOption icon="user" title="Por beneficiario" text="Búsqueda por datos personales" />
            <RemittanceOption icon="clock" title="Historial reciente" text="Últimas consultas y recepciones" />
          </section>

          <p className="remittance-security">Operaciones seguras y trazables con Antilla</p>
        </section>
      </main>
    );
  }

  if (screen === "giro") {
    return (
      <main className="giro-screen">
        <BackButton onClick={() => navigate("services")} />
        <img className="giro-image" src={giroImage} alt="Crear Giro" />
      </main>
    );
  }

  if (screen === "extraction") {
    return (
      <main className="extraction-screen">
        <BackButton onClick={() => navigate("services")} />
        <img className="extraction-image" src={extractionImage} alt="Extraccion de Dinero" />
      </main>
    );
  }

  if (screen === "deposit") {
    return (
      <main className="deposit-screen">
        <BackButton onClick={() => navigate("services")} />
        <img className="deposit-image" src={depositImage} alt="Insercion de Efectivo" />
      </main>
    );
  }

  if (screen === "card") {
    return (
      <main className="card-screen">
        <BackButton onClick={() => navigate("services")} />
        <img className="card-image" src={cardImage} alt="Mi Tarjeta Antilla" />
      </main>
    );
  }

  return (
    <main className="image-screen">
      <img className="products-background" src={productsBackground} alt="Productos Antilla" />
      <BackButton onClick={() => navigate("home")} />
      <img
        className="top-logo"
        src="/assets/logo.png"
        alt="Antilla Capital"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = logoFallback;
        }}
      />
      <div className="services-heading">
        <p className="services-title">Servicios Casas de Cambio</p>
        <p className="services-subtitle">Selecciona una opcion para continuar</p>
      </div>
      <section className="product-list" aria-label="Productos disponibles">
        {products.map((product) => (
          <article
            className="product-card"
            key={product.title}
            onClick={() => {
              if (product.icon === "exchange") {
                navigate("exchange");
              }
              if (product.icon === "send") {
                navigate("remittance");
              }
              if (product.icon === "wallet") {
                navigate("giro");
              }
              if (product.icon === "cash") {
                navigate("extraction");
              }
              if (product.icon === "deposit") {
                navigate("deposit");
              }
              if (product.icon === "card") {
                navigate("card");
              }
            }}
          >
            <div className="product-icon">
              <ProductIcon type={product.icon} />
            </div>
            <div className="product-copy">
              <h2>{product.title}</h2>
              <p>{product.text}</p>
              <span>{product.tag}</span>
            </div>
            <span className="product-arrow" aria-hidden="true">
              ›
            </span>
          </article>
        ))}
      </section>
      <div className="bottom-card">
        <img src={bottomCard} alt="" />
      </div>
    </main>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
