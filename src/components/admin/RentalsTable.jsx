import React from 'react';
import './RentalsTable.css';

const RentalsTable = ({ rentals, title = "Recent Rentals" }) => {
    return (
        <div className="rentals-table">
            <div className="table-header">
                <h3 className="table-title">{title}</h3>
            </div>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>User</th>
                            <th>Car</th>
                            <th>Dates</th>
                            <th>Amount</th>
                            <th>Payment</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rentals.map(rental => (
                            <tr key={rental.id}>
                                <td>{rental.id}</td>
                                <td>
                                    <div>{rental.userName}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#999' }}>{rental.userEmail}</div>
                                </td>
                                <td>{rental.carName}</td>
                                <td>
                                    <div>{rental.pickupDate}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#999' }}>to {rental.returnDate}</div>
                                </td>
                                <td style={{ fontWeight: 600 }}>${rental.totalAmount.toLocaleString()}</td>
                                <td className="payment-method">{rental.paymentMethod}</td>
                                <td>
                                    <span className={`status-badge ${rental.status.toLowerCase()}`}>
                                        {rental.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RentalsTable;
