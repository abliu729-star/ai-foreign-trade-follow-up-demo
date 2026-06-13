import { productBrief } from '../data/mockData';

function ProductBrief() {
  return (
    <section className="section section-muted" id="product-brief">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Product Information</p>
          <h2>产品资料整理｜Product Brief</h2>
        </div>
        <p className="section-description">
          外贸跟单需要快速理解产品信息，并把客户关心的规格、价格、交期、定制要求和卖点整理清楚。本模块用于模拟产品资料归纳能力。
        </p>
        <div className="table-shell">
          <table className="info-table">
            <tbody>
              {productBrief.map((item) => (
                <tr key={item.label}>
                  <th scope="row">{item.label}</th>
                  <td>{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default ProductBrief;
