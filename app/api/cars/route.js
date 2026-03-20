import db from '../../../lib/db';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const make = searchParams.get('make');
    const minPrice = parseInt(searchParams.get('minPrice')) || 0;
    const maxPrice = parseInt(searchParams.get('maxPrice')) || Number.MAX_SAFE_INTEGER;
    const minYear = parseInt(searchParams.get('minYear')) || 0;
    const maxYear = parseInt(searchParams.get('maxYear')) || Number.MAX_SAFE_INTEGER;
    const minMileage = parseInt(searchParams.get('minMileage')) || 0;
    const maxMileage = parseInt(searchParams.get('maxMileage')) || Number.MAX_SAFE_INTEGER;
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const offset = (page - 1) * limit;
    const sort = searchParams.get('sort') || 'scrapedAt_desc';

    let orderBy;
    switch (sort) {
      case 'price_asc':
        orderBy = 'price ASC';
        break;
      case 'price_desc':
        orderBy = 'price DESC';
        break;
      case 'year_asc':
        orderBy = 'year ASC';
        break;
      case 'year_desc':
        orderBy = 'year DESC';
        break;
      default:
        orderBy = 'scrapedAt DESC';
        break;
    }

    let query = 'SELECT * FROM cars WHERE price >= ? AND price <= ? AND year >= ? AND year <= ? AND mileage >= ? AND mileage <= ?';
    const params = [minPrice, maxPrice, minYear, maxYear, minMileage, maxMileage];

    if (make) {
      query += ' AND make = ?';
      params.push(make);
    }

    query += ` ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const stmt = db.prepare(query);
    const cars = stmt.all(...params);

    const countQuery = 'SELECT COUNT(*) as count FROM cars WHERE price >= ? AND price <= ? AND year >= ? AND year <= ? AND mileage >= ? AND mileage <= ?';
    const countParams = [minPrice, maxPrice, minYear, maxYear, minMileage, maxMileage];

    if (make) {
      const countStmt = db.prepare(countQuery + ' AND make = ?');
      const total = countStmt.get(...countParams, make).count;
      return NextResponse.json({
        cars,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      });
    }

    const countStmt = db.prepare(countQuery);
    const total = countStmt.get(...countParams).count;

    return NextResponse.json({
      cars,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
