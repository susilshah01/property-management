import { Card, Col, Row, Tag } from 'antd';

export const StatsCards = () => {
  return (
    <div style={{ padding: 24 }}>
      <Row gutter={24}>
        {/* Welcome Card */}
        <Col span={8}>
          <Card
            bordered={false}
            style={{
              background: '#fdf2f8',
              border: '1px solid #fce7f3',
              padding: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              width: '100%',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0px 0px 14px 0px #0000000A',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ color: '#be185d', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                Welcome Back
              </div>
              <div style={{ color: '#881337', fontSize: 32, fontWeight: 700 }}>David</div>
            </div>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: '#fce7f3',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: 32, color: '#be185d' }}
                >
                  gps_fixed
                </span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 24,
                  height: 24,
                  background: '#fb923c',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ width: 8, height: 8, background: '#fff', borderRadius: '50%' }}></div>
              </div>
            </div>
          </Card>
        </Col>

        {/* Total Developer Card */}
        <Col span={8}>
          <Card
            bordered={false}
            style={{
              background: '#2563eb',
              border: '1px solid #1d4ed8',
              padding: 24,
              color: '#fff',
              width: '100%',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0px 0px 14px 0px #0000000A',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ color: '#bfdbfe', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                  Total Developer
                </div>
                <div style={{ fontSize: 48, fontWeight: 700 }}>1045</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#86efac', fontSize: 14, fontWeight: 500 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                  trending_up
                </span>
                +3.22%
              </div>
            </div>
            {/* Simple line chart representation */}
            <div style={{ height: 48, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
              {[20, 35, 25, 45, 30, 50, 40, 60, 45, 55, 50, 65].map((height, index) => (
                <div
                  key={index}
                  style={{
                    background: '#60a5fa',
                    borderRadius: 2,
                    flex: 1,
                    height: `${height}%`,
                  }}
                />
              ))}
            </div>
          </Card>
        </Col>

        {/* Total Properties Card */}
        <Col span={8}>
          <Card
            bordered={false}
            style={{
              background: '#059669',
              border: '1px solid #047857',
              padding: 24,
              color: '#fff',
              width: '100%',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0px 0px 14px 0px #0000000A',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ color: '#a7f3d0', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                  Total Properties
                </div>
                <div style={{ fontSize: 48, fontWeight: 700 }}>4082</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#bbf7d0', fontSize: 14, fontWeight: 500 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                  trending_up
                </span>
                +14.85%
              </div>
            </div>
            {/* Simple bar chart representation */}
            <div style={{ height: 48, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
              {[40, 60, 35, 70, 45, 80, 55, 65, 50, 75, 60, 85].map((height, index) => (
                <div
                  key={index}
                  style={{
                    background: '#34d399',
                    borderRadius: 2,
                    flex: 1,
                    height: `${height}%`,
                  }}
                />
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StatsCards;







