import { useState } from 'react'
import { Ticket, Scissors, Check } from 'lucide-react'
import './VoucherCard.css'

interface VoucherCardProps {
    voucher: {
        label: string;
        value: string;
        minSpend: string;
        expiry: string;
    }
}

const VoucherCard = ({ voucher }: VoucherCardProps) => {
    const [isClaimed, setIsClaimed] = useState(false)

    const handleClaim = () => {
        setIsClaimed(true)
    }

    return (
        <div className={`voucher-card ${isClaimed ? 'claimed' : ''}`}>
            <div className="voucher-left">
                <div className="voucher-type-icon">
                    <Ticket size={24} />
                </div>
                <div className="voucher-main-info">
                    <span className="voucher-label">{voucher.label}</span>
                    <h3 className="voucher-value">{voucher.value}</h3>
                    <p className="voucher-min-spend">Min. Belanja {voucher.minSpend}</p>
                </div>
            </div>

            <div className="voucher-divider">
                <div className="dot top"></div>
                <div className="line"></div>
                <div className="dot bottom"></div>
            </div>

            <div className="voucher-right">
                <div className="voucher-expiry">
                    <span>Berakhir dalam:</span>
                    <p>{voucher.expiry}</p>
                </div>
                <button
                    className={`btn btn-sm ${isClaimed ? 'btn-secondary' : 'btn-primary'} claim-btn`}
                    onClick={handleClaim}
                    disabled={isClaimed}
                >
                    {isClaimed ? (
                        <><Check size={16} /> Tersimpan</>
                    ) : (
                        'Klaim'
                    )}
                </button>
            </div>

            <div className="voucher-scissors hide-mobile">
                <Scissors size={14} />
            </div>
        </div>
    )
}

export default VoucherCard
