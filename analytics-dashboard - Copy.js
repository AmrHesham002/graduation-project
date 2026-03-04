/**
 * Automotive Data Analytics Dashboard JavaScript
 * Handles initialization of Chart.js elements and UI animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Globals for Chart Defaults
    Chart.defaults.color = '#a0a5b1';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 17, 21, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#ffffff';
    Chart.defaults.plugins.tooltip.bodyColor = '#a0a5b1';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 10;

    // 1. Initialize Animated Counters
    initCounters();

    // 2. Initialize Charts
    initServiceTrendsChart();
    initIssueCategoriesChart();
    initPartsUsageChart();
    initTechPerformanceChart();
    initHealthScoreMeter();

});

/**
 * Animates number counters from 0 to target value
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isFloat = counter.getAttribute('data-target').includes('.');
        const duration = 2000; // 2 seconds
        const stepTime = 20; // ms per step
        const steps = duration / stepTime;
        const inc = target / steps;
        
        let current = 0;
        
        const updateCounter = () => {
            current += inc;
            if (current < target) {
                counter.innerText = isFloat ? current.toFixed(1) : Math.ceil(current);
                setTimeout(updateCounter, stepTime);
            } else {
                counter.innerText = isFloat ? target.toFixed(1) : target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

/**
 * Line Chart: Service Volume Trends
 */
function initServiceTrendsChart() {
    const ctx = document.getElementById('serviceTrendsChart').getContext('2d');
    
    // Gradient filling for the line chart
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 229, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(0, 229, 255, 0.01)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Service Volume',
                data: [420, 500, 550, 620, 580, 700, 850, 810, 760, 920, 890, 1050],
                borderColor: '#00e5ff',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#0f1115',
                pointBorderColor: '#00e5ff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4 // Smooth curves
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Donut Chart: Issue Categories
 */
function initIssueCategoriesChart() {
    const ctx = document.getElementById('issueCategoriesChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Engine Diagnostics', 'Brake Systems', 'Transmission', 'Suspension', 'Electrical'],
            datasets: [{
                data: [35, 25, 15, 15, 10],
                backgroundColor: [
                    '#00e5ff', // Neon Blue
                    '#00ff88', // Neon Green
                    '#ff9100', // Neon Orange
                    '#b052ff', // Neon Purple
                    '#ff4081'  // Neon Pink
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#a0a5b1',
                        usePointStyle: true,
                        padding: 15,
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

/**
 * Bar Chart: Parts Usage Analytics
 */
function initPartsUsageChart() {
    const ctx = document.getElementById('partsUsageChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Filters', 'Brake Pads', 'Spark Plugs', 'Batteries', 'Rotors'],
            datasets: [{
                label: 'Units Used',
                data: [340, 280, 210, 150, 120],
                backgroundColor: 'rgba(176, 82, 255, 0.8)',
                borderColor: '#b052ff',
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false, drawBorder: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Radar Chart: Technician Performance Matrix
 */
function initTechPerformanceChart() {
    const ctx = document.getElementById('techPerformanceChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Speed', 'Accuracy', 'Customer Rating', 'Complex Diag', 'Standard Maint', 'Safety Compliance'],
            datasets: [
                {
                    label: 'Senior Tech Avg',
                    data: [85, 92, 95, 88, 98, 100],
                    backgroundColor: 'rgba(0, 255, 136, 0.2)',
                    borderColor: '#00ff88',
                    pointBackgroundColor: '#00ff88',
                    borderWidth: 2
                },
                {
                    label: 'Junior Tech Avg',
                    data: [75, 80, 88, 65, 85, 95],
                    backgroundColor: 'rgba(0, 229, 255, 0.2)',
                    borderColor: '#00e5ff',
                    pointBackgroundColor: '#00e5ff',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: {
                        color: '#a0a5b1',
                        font: { size: 10 }
                    },
                    ticks: {
                        display: false, // hide the inner numbers
                        min: 0,
                        max: 100
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#a0a5b1', usePointStyle: true, font: { size: 11 } }
                }
            }
        }
    });
}

/**
 * Vehicle Health Score Circular Meter using Chart.js Doughnut
 */
function initHealthScoreMeter() {
    const ctx = document.getElementById('healthScoreChart').getContext('2d');
    
    // Custom plugin to draw something in the center if needed, but we use HTML overlay 
    // for easier animation handling in this implementation.
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Health Score', 'Missing'],
            datasets: [{
                data: [86, 14], // Current Score is 86
                backgroundColor: [
                    '#00ff88', // Score color
                    'rgba(255, 255, 255, 0.05)' // Background track color
                ],
                borderWidth: 0,
                borderRadius: [10, 0] // Rounded edges on the score bar
            }]
        },
        options: {
            responsive: false, // Keeping it fixed size inside Flex container
            cutout: '85%',
            rotation: 225, // Start from bottom left
            circumference: 270, // Create a horseshoe shape
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            },
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        }
    });
}
