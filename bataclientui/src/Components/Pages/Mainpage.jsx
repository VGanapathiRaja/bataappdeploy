import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import '../../style.css';

export default function Mainpage() {

    const products = [
        {
            id: 1,
            name: "Premium Headphones",
            category: "Electronics",
            price: "$89.00",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"
        },
        {
            id: 2,
            name: "Classic Wrist Watch",
            category: "Accessories",
            price: "$120.00",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
        },
        {
            id: 3,
            name: "Modern Sneakers",
            category: "Fashion",
            price: "$75.00",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
        },
        {
            id: 4,
            name: "Luxury Backpack",
            category: "Lifestyle",
            price: "$95.00",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
        }
    ];

    const trending = [
        {
            id: 1,
            title: "Modern Fashion",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
        },
        {
            id: 2,
            title: "Lifestyle Collection",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
        },
        {
            id: 3,
            title: "Premium Accessories",
            image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900"
        }
    ];

    return (

        <div className="home-page">



            {/* HERO SLIDER */}

            <section id="home" className="hero-section">

                <Carousel fade controls indicators interval={4000}>

                    <Carousel.Item>
                        <img
                            className="hero-image"
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800"
                            alt="Fashion store collection"
                        />

                        <Carousel.Caption>
                            <div className="hero-content">
                                <span>WELCOME TO VGR STORE</span>
                                <h1>Discover Your Own Style</h1>
                                <p>
                                    Explore our exclusive collections.
                                    Experience quality, creativity and
                                    premium products.
                                </p>
                                <Button className="hero-btn" href="#products">
                                    Explore Collection
                                </Button>
                            </div>
                        </Carousel.Caption>
                    </Carousel.Item>


                    <Carousel.Item>
                        <img
                            className="hero-image"
                            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800"
                            alt="Fashion shopping"
                        />

                        <Carousel.Caption>
                            <div className="hero-content">
                                <span>NEW ARRIVALS</span>
                                <h1>Fashion That Speaks</h1>
                                <p>
                                    Upgrade your everyday look with
                                    our latest fashion collection.
                                </p>
                                <Button className="hero-btn" href="#trending">
                                    Discover More
                                </Button>
                            </div>
                        </Carousel.Caption>
                    </Carousel.Item>


                    <Carousel.Item>
                        <img
                            className="hero-image"
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800"
                            alt="Premium clothing collection"
                        />

                        <Carousel.Caption>
                            <div className="hero-content">
                                <span>EXCLUSIVE COLLECTION</span>
                                <h1>Style Meets Elegance</h1>
                                <p>
                                    Find your favourite products and
                                    make every moment special.
                                </p>
                                <Button className="hero-btn" href="#collections">
                                    Shop Collection
                                </Button>
                            </div>
                        </Carousel.Caption>
                    </Carousel.Item>

                </Carousel>

            </section>


            {/* FEATURES */}

            <section className="features-section">
                <Container>
                    <Row className="g-4">

                        <Col md={4}>
                            <div className="feature-box">
                                <div className="feature-icon">✦</div>
                                <h5>Premium Quality vgr team hiiiiii</h5>
                                <p>Carefully selected quality products.</p>
                            </div>
                        </Col>

                        <Col md={4}>
                            <div className="feature-box">
                                <div className="feature-icon">♧</div>
                                <h5>Fast Delivery hii team by pria</h5>
                                <p>Get your favourite products delivered.</p>
                            </div>
                        </Col>

                        <Col md={4}>
                            <div className="feature-box">
                                <div className="feature-icon">♡</div>
                                <h5>Customer Support</h5>
                                <p>We are always here to help you.</p>
                            </div>
                        </Col>

                    </Row>
                </Container>
            </section>


            {/* PRODUCT SECTION */}

            <section id="products" className="product-section">

                <Container>

                    <div className="section-heading">
                        <span>OUR PRODUCTS</span>
                        <h2>Explore Our Collection</h2>
                        <p>
                            Discover products designed to match
                            your personality and lifestyle.
                        </p>
                    </div>

                    <Row className="g-4">

                        {products.map((product) => (

                            <Col xs={12} sm={6} lg={3} key={product.id}>

                                <Card className="product-card">

                                    <div className="product-image-wrapper">

                                        <Card.Img
                                            variant="top"
                                            src={product.image}
                                            alt={product.name}
                                        />

                                        <Badge className="product-badge">
                                            NEW
                                        </Badge>

                                    </div>

                                    <Card.Body>

                                        <small>{product.category}</small>

                                        <Card.Title>
                                            {product.name}
                                        </Card.Title>

                                        <div className="product-bottom">

                                            <h5>{product.price}</h5>

                                            <Button className="product-btn">
                                                View Product
                                            </Button>

                                        </div>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>

                </Container>

            </section>


            {/* CREATIVE DESIGN SECTION */}

            <section id="collections" className="creative-section">

                <Container>

                    <Row className="align-items-center g-4">

                        <Col lg={6}>

                            <div className="creative-image">

                                <img
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                                    alt="Creative shopping collection"
                                />

                                <div className="creative-small-image">
                                    <img
                                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
                                        alt="Fashion design"
                                    />
                                </div>

                                <div className="creative-label">
                                    EST. 2026
                                </div>

                            </div>

                        </Col>


                        <Col lg={6}>

                            <div className="creative-content">

                                <span>OUR CREATIVE WORLD</span>

                                <h2>
                                    More Than Shopping.
                                    <br />
                                    It's An Experience.
                                </h2>

                                <p>
                                    We believe every product tells a story.
                                    Our collections combine creativity,
                                    quality and modern lifestyle to give
                                    you something special.
                                </p>

                                <ul>
                                    <li>✓ Carefully selected collections</li>
                                    <li>✓ Modern and creative designs</li>
                                    <li>✓ Quality products at great prices</li>
                                </ul>

                                <Button className="creative-btn">
                                    Discover Our Story
                                </Button>

                            </div>

                        </Col>

                    </Row>

                </Container>

            </section>


            {/* TRENDING SECTION */}

            <section id="trending" className="trending-section">

                <Container>

                    <div className="section-heading">
                        <span>HOT COLLECTIONS</span>
                        <h2>Trending This Season</h2>
                        <p>
                            Explore what's popular and find
                            something you love.
                        </p>
                    </div>

                    <Row className="g-4">

                        {trending.map((item) => (

                            <Col xs={12} md={4} key={item.id}>

                                <div className="trending-card">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                    <div className="trending-overlay">

                                        <h3>{item.title}</h3>

                                        <Button variant="light">
                                            Explore Now →
                                        </Button>

                                    </div>

                                </div>

                            </Col>

                        ))}

                    </Row>

                </Container>

            </section>


            {/* PROMOTIONAL BANNER */}

            <section className="offer-section">

                <Container>

                    <div className="offer-content">

                        <span>LIMITED TIME OFFER</span>

                        <h2>Make Your Style More Special</h2>

                        <p>
                            Discover our exclusive collection
                            and enjoy something extraordinary.
                        </p>

                        <Button className="offer-btn" href="#products">
                            Shop Now
                        </Button>

                    </div>

                </Container>

            </section>


        </div>
    );
}

